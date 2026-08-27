"use client";


import { useState, useEffect } from "react";
import type { Employee } from "@/lib/employees";
import { X, User, Fingerprint, Briefcase, Wallet, Landmark, Plus, Trash2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import FormSection from "@/components/directory/FormSection";

interface LineItem {
  id: string;
  label: string;
  amount: string;
}

interface CandidateFormData {
  employeeNumber: string;
  fullName: string;
  email: string;
  mobile: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  bloodGroup: string;
  aadhaar: string;
  pan: string;
  uan: string;
  passport: string;
  drivingLicense: string;
  designation: string;
  department: string;
  location: string;
  reportingTo: string;
  userRole: string;
  employeeType: string;
  employeeStatus: string;
  dateOfJoining: string;
  shift: string;
  basicSalary: string;
  bankName: string;
  branchName: string;
  accountNumber: string;
  accountHolderName: string;
  ifscCode: string;
}

const emptyForm: CandidateFormData = {
  employeeNumber: "", fullName: "", email: "", mobile: "", dob: "", gender: "",
  maritalStatus: "", bloodGroup: "", aadhaar: "", pan: "", uan: "", passport: "",
  drivingLicense: "", designation: "", department: "", location: "", reportingTo: "",
  userRole: "employee", employeeType: "permanent", employeeStatus: "active",
  dateOfJoining: "", shift: "", basicSalary: "", bankName: "", branchName: "",
  accountNumber: "", accountHolderName: "", ifscCode: "",
};

export default function AddCandidateModal({
  isOpen,
  onClose,
  editingEmployee, // NEW: null = "add" mode, an object = "edit" mode
}: {
  isOpen: boolean;
  onClose: () => void;
  editingEmployee?: Employee | null;
}) {
  const [form, setForm] = useState<CandidateFormData>(emptyForm);
  // NEW: whenever a different employee is passed in to edit, pre-fill the form
  useEffect(() => {
    if (editingEmployee) {
      setForm((prev) => ({
        ...prev,
        fullName: editingEmployee.name,
        designation: editingEmployee.role,
        department: editingEmployee.department,
      }));
    } else {
      setForm(emptyForm);
    }
  }, [editingEmployee]);
  const [allowances, setAllowances] = useState<LineItem[]>([]);
  const [deductions, setDeductions] = useState<LineItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
 

  if (!isOpen) return null; // don't render anything when closed

  // Generic change handler — works for every text/select input via its `name`
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // --- Allowance / Deduction dynamic rows ---
  const addLineItem = (setter: React.Dispatch<React.SetStateAction<LineItem[]>>) => {
    setter((prev) => [...prev, { id: crypto.randomUUID(), label: "", amount: "" }]);
  };

  const updateLineItem = (
    setter: React.Dispatch<React.SetStateAction<LineItem[]>>,
    id: string,
    field: "label" | "amount",
    value: string
  ) => {
    setter((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeLineItem = (
    setter: React.Dispatch<React.SetStateAction<LineItem[]>>,
    id: string
  ) => {
    setter((prev) => prev.filter((item) => item.id !== id));
  };

  // --- Salary calculation ---
  const sum = (items: LineItem[]) =>
    items.reduce((total, item) => total + (parseFloat(item.amount) || 0), 0);

  const basic = parseFloat(form.basicSalary) || 0;
  const totalSalary = basic + sum(allowances) - sum(deductions);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = { ...form, allowances, deductions, totalSalary };
    // TODO: POST `payload` to your backend API
    console.log("New candidate:", payload);

    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      setForm(emptyForm);
      setAllowances([]);
      setDeductions([]);
    }, 1000);
  };

  return (
    // Overlay: fixed, covers whole screen, click outside to close
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-3xl rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          
<h2 className="text-lg font-extrabold text-ink-900">
  {editingEmployee ? "Edit Employee" : "Add Candidate"}
</h2>

          <Button type="submit" isLoading={isSubmitting} onClick={handleSubmit} className="gap-1.5">
  {editingEmployee ? "✓ Save Changes" : "✓ Add Candidate"}
</Button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[75vh] overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-6">
            {/* --- Personal Details --- */}
            <FormSection icon={<User className="h-4 w-4 text-indigo-600" />} iconBg="bg-indigo-100" title="Personal Details">
              <Input id="employeeNumber" name="employeeNumber" label="Employee Number (Optional)" placeholder="e.g. ZEN001" value={form.employeeNumber} onChange={handleChange} />
              <Input id="fullName" name="fullName" label="Full Name" placeholder="Enter full name" value={form.fullName} onChange={handleChange} required />
              <Input id="email" name="email" type="email" label="Email Address" placeholder="Enter email" value={form.email} onChange={handleChange} required />
              <Input id="mobile" name="mobile" label="Mobile Number" placeholder="Enter mobile number" value={form.mobile} onChange={handleChange} required />
              <Input id="dob" name="dob" type="date" label="Date of Birth" value={form.dob} onChange={handleChange} />
              <Select id="gender" name="gender" label="Gender" value={form.gender} onChange={handleChange}
                options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "other", label: "Other" }]} />
              <Select id="maritalStatus" name="maritalStatus" label="Marital Status" value={form.maritalStatus} onChange={handleChange}
                options={[{ value: "single", label: "Single" }, { value: "married", label: "Married" }]} />
              <Select id="bloodGroup" name="bloodGroup" label="Blood Group" value={form.bloodGroup} onChange={handleChange}
                options={["A+","A-","B+","B-","O+","O-","AB+","AB-"].map((g) => ({ value: g, label: g }))} />
            </FormSection>

            {/* --- Identity Information --- */}
            <FormSection icon={<Fingerprint className="h-4 w-4 text-amber-600" />} iconBg="bg-amber-100" title="Identity Information">
              <Input id="aadhaar" name="aadhaar" label="Aadhaar Number" placeholder="Enter 12-digit Aadhaar number" value={form.aadhaar} onChange={handleChange} maxLength={12} />
              <Input id="pan" name="pan" label="PAN Number" placeholder="Enter PAN number" value={form.pan} onChange={handleChange} />
              <Input id="uan" name="uan" label="UAN Number" placeholder="Enter UAN number" value={form.uan} onChange={handleChange} />
              <Input id="passport" name="passport" label="Passport Number" placeholder="Enter passport number" value={form.passport} onChange={handleChange} />
              <Input id="drivingLicense" name="drivingLicense" label="Driving License Number" placeholder="Enter driving license number" value={form.drivingLicense} onChange={handleChange} />
            </FormSection>

            {/* --- Employment Details --- */}
            <FormSection icon={<Briefcase className="h-4 w-4 text-emerald-600" />} iconBg="bg-emerald-100" title="Employment Details">
              <Input id="designation" name="designation" label="Designation" placeholder="Type to search designation..." value={form.designation} onChange={handleChange} required />
              <Input id="department" name="department" label="Department" placeholder="Type to search department..." value={form.department} onChange={handleChange} required />
              <Input id="location" name="location" label="Location" placeholder="Type to search location..." value={form.location} onChange={handleChange} required />
              <Input id="reportingTo" name="reportingTo" label="Reporting To" placeholder="Type to search manager..." value={form.reportingTo} onChange={handleChange} />
              <Select id="userRole" name="userRole" label="User Role" value={form.userRole} onChange={handleChange}
                options={[{ value: "employee", label: "Employee" }, { value: "manager", label: "Manager" }, { value: "hr", label: "HR" }]} required />
              <Select id="employeeType" name="employeeType" label="Employee Type" value={form.employeeType} onChange={handleChange}
                options={[{ value: "permanent", label: "Permanent" }, { value: "contract", label: "Contract" }, { value: "intern", label: "Intern" }]} required />
              <Select id="employeeStatus" name="employeeStatus" label="Employee Status" value={form.employeeStatus} onChange={handleChange}
                options={[{ value: "active", label: "Active" }, { value: "onLeave", label: "On Leave" }]} />
              <Input id="dateOfJoining" name="dateOfJoining" type="date" label="Date of Joining" value={form.dateOfJoining} onChange={handleChange} />
              <Select id="shift" name="shift" label="Shift" value={form.shift} onChange={handleChange}
                options={[{ value: "general", label: "General (9-6)" }, { value: "night", label: "Night" }]} required />
            </FormSection>

            {/* --- Compensation & Benefits --- */}
            <FormSection icon={<Wallet className="h-4 w-4 text-violet-600" />} iconBg="bg-violet-100" title="Compensation & Benefits">
              <div className="col-span-2">
                <Input id="basicSalary" name="basicSalary" type="number" label="Basic Salary" placeholder="Enter basic salary" value={form.basicSalary} onChange={handleChange} />
              </div>

              {/* Allowances - dynamic list */}
              <div className="col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink-700">Allowances</span>
                  <button type="button" onClick={() => addLineItem(setAllowances)} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline">
                    <Plus className="h-3.5 w-3.5" /> Add More
                  </button>
                </div>
                {allowances.length === 0 ? (
                  <p className="text-center text-xs italic text-ink-400 py-2">
                    No allowances added. Click &quot;Add More&quot; to add one.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {allowances.map((item) => (
                      <div key={item.id} className="flex gap-2">
                        <input placeholder="Label (e.g. HRA)" value={item.label} onChange={(e) => updateLineItem(setAllowances, item.id, "label", e.target.value)} className="flex-1 rounded-md border border-ink-200 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                        <input type="number" placeholder="Amount" value={item.amount} onChange={(e) => updateLineItem(setAllowances, item.id, "amount", e.target.value)} className="w-32 rounded-md border border-ink-200 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                        <button type="button" onClick={() => removeLineItem(setAllowances, item.id)} className="text-ink-400 hover:text-rose-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Deductions - dynamic list (same pattern as allowances) */}
              <div className="col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink-700">Deductions</span>
                  <button type="button" onClick={() => addLineItem(setDeductions)} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline">
                    <Plus className="h-3.5 w-3.5" /> Add More
                  </button>
                </div>
                {deductions.length === 0 ? (
                  <p className="text-center text-xs italic text-ink-400 py-2">
                    No deductions added. Click &quot;Add More&quot; to add one.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {deductions.map((item) => (
                      <div key={item.id} className="flex gap-2">
                        <input placeholder="Label (e.g. PF)" value={item.label} onChange={(e) => updateLineItem(setDeductions, item.id, "label", e.target.value)} className="flex-1 rounded-md border border-ink-200 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                        <input type="number" placeholder="Amount" value={item.amount} onChange={(e) => updateLineItem(setDeductions, item.id, "amount", e.target.value)} className="w-32 rounded-md border border-ink-200 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                        <button type="button" onClick={() => removeLineItem(setDeductions, item.id)} className="text-ink-400 hover:text-rose-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Salary Summary */}
              <div className="col-span-2 mt-2 rounded-lg bg-indigo-50 px-4 py-3">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-600">Basic Salary:</span>
                  <span className="font-semibold text-ink-900">₹{basic.toFixed(2)}</span>
                </div>
                <div className="mt-1 flex justify-between border-t border-indigo-100 pt-1 text-sm">
                  <span className="font-bold text-ink-900">Total Salary:</span>
                  <span className="font-bold text-indigo-600">₹{totalSalary.toFixed(2)}</span>
                </div>
              </div>
            </FormSection>

            {/* --- Bank Details --- */}
            <FormSection icon={<Landmark className="h-4 w-4 text-blue-600" />} iconBg="bg-blue-100" title="Employee Bank Details">
              <Input id="bankName" name="bankName" label="Bank Name" placeholder="Enter bank name" value={form.bankName} onChange={handleChange} />
              <Input id="branchName" name="branchName" label="Branch Name" placeholder="Enter branch name" value={form.branchName} onChange={handleChange} />
              <Input id="accountNumber" name="accountNumber" label="Account Number" placeholder="Enter account number" value={form.accountNumber} onChange={handleChange} />
              <Input id="accountHolderName" name="accountHolderName" label="Account Holder Name" placeholder="Enter account holder name" value={form.accountHolderName} onChange={handleChange} />
              <Input id="ifscCode" name="ifscCode" label="IFSC Code" placeholder="Enter IFSC code" value={form.ifscCode} onChange={handleChange} />
            </FormSection>
          </div>
        </form>

        {/* Footer */}
        <div className="border-t border-ink-100 px-6 py-4">
          <Button type="submit" isLoading={isSubmitting} onClick={handleSubmit} className="gap-1.5">
            ✓ Add Candidate
          </Button>
        </div>
      </div>
    </div>
  );
}