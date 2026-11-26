import { useState, useEffect, useRef } from "react";
import { memberApi, planApi, trainerApi, renewalApi } from "../api/services";
import { Card, Badge } from "../components/ui";
import { formatDate, getExpiryStatus, getInitials } from "../utils/helpers";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiMoreVertical,
  FiUserPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const formCardRef = useRef(null);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);

  // Renewal Modal State
  const [showRenewalModal, setShowRenewalModal] = useState(false);
  const [renewalMember, setRenewalMember] = useState(null);
  const [renewalPlanId, setRenewalPlanId] = useState("");
  const [renewalAmount, setRenewalAmount] = useState("");
  const [renewalLoading, setRenewalLoading] = useState(false);
  const [renewalError, setRenewalError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "Male",
    address: "",
    photoUrl: "",
    planId: "",
    trainerId: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [membersData, plansData, trainersData] = await Promise.all([
        memberApi.getAll(),
        planApi.getActive(),
        trainerApi.getAll(),
      ]);
      setMembers(membersData);
      setPlans(plansData);
      setTrainers(trainersData);
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (showForm && formCardRef.current) {
      // Use requestAnimationFrame for smoother scrolling after DOM is ready
      const timer = setTimeout(() => {
        requestAnimationFrame(() => {
          formCardRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [showForm]);
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchData();
      return;
    }
    try {
      const data = await memberApi.search(searchTerm);
      setMembers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name || "",
      email: member.email || "",
      phone: member.phone || "",
      age: member.age || "",
      gender: member.gender || "Male",
      address: member.address || "",
      photoUrl: member.photoUrl || "",
      planId: member.planId?.toString() || "",
      trainerId: member.trainerId?.toString() || "",
    });
    setShowForm(true);
    setFormError("");
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMember(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "Male",
      address: "",
      photoUrl: "",
      planId: "",
      trainerId: "",
    });
    setFormError("");
  };

  const handleDeactivate = async (memberId) => {
    if (!confirm("Deactivate this member?")) return;
    try {
      await memberApi.deactivate(memberId);
      fetchData();
    } catch (error) {
      console.error("Error deactivating:", error);
      alert(error.message);
    }
  };

  const handleActivate = async (memberId) => {
    if (!confirm("Activate this member?")) return;
    try {
      await memberApi.activate(memberId);
      fetchData();
    } catch (error) {
      console.error("Error activating:", error);
      alert(error.message);
    }
  };

  const openRenewalModal = (member) => {
    setRenewalMember(member);
    setRenewalPlanId("");
    setRenewalAmount("");
    setRenewalError("");
    setShowRenewalModal(true);
  };

  const closeRenewalModal = () => {
    setShowRenewalModal(false);
    setRenewalMember(null);
    setRenewalPlanId("");
    setRenewalAmount("");
    setRenewalError("");
  };

  const handleRenewalPlanChange = (e) => {
    const pId = e.target.value;
    setRenewalPlanId(pId);
    const selectedPlan = plans.find((p) => p.planId.toString() === pId);
    if (selectedPlan) {
      setRenewalAmount(selectedPlan.price);
    }
  };

  const handleRenewal = async (e) => {
    e.preventDefault();
    if (!renewalPlanId) {
      setRenewalError("Please select a plan");
      return;
    }
    setRenewalLoading(true);
    setRenewalError("");
    try {
      await renewalApi.renew({
        memberId: renewalMember.memberId,
        planId: parseInt(renewalPlanId, 10),
        amountPaid: parseFloat(renewalAmount),
      });
      closeRenewalModal();
      fetchData();
    } catch (error) {
      console.error("Error renewing membership:", error);
      setRenewalError(
        error.response?.data?.message ||
          error.message ||
          "Failed to renew membership"
      );
    } finally {
      setRenewalLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError("");
    try {
      const payload = {
        ...formData,
        age: parseInt(formData.age, 10),
        planId: formData.planId ? parseInt(formData.planId, 10) : null,
        trainerId: formData.trainerId ? parseInt(formData.trainerId, 10) : null,
      };

      if (editingMember) {
        await memberApi.update(editingMember.memberId, payload);
      } else {
        await memberApi.create(payload);
      }
      handleCancel();
      fetchData();
    } catch (error) {
      console.error("Error saving member", error);
      setFormError(
        error.response?.data?.message ||
          error.message ||
          "Failed to save member",
      );
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Member Directory</h1>
          <p className="page-subtitle">
            Manage gym members, profiles, and subscriptions.
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingMember(null);
            handleCancel();
            setShowForm(true);
          }}
          disabled={formLoading}
        >
          <FiUserPlus /> Register Member
        </button>
      </div>

      {showForm && (
        <Card
          ref={formCardRef}
          className="mb-8 border-0 shadow-lg ring-2 ring-primary-200 animate-slide-in bg-gradient-to-br from-white to-surface-50"
        >
          {/* Form Header */}
          <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4 rounded-t-2xl flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-primary-100 uppercase tracking-widest">
                {editingMember ? "Update Information" : "New Registration"}
              </p>
              <h2 className="text-2xl font-bold text-white mt-1">
                {editingMember
                  ? `Edit: ${editingMember.name}`
                  : "Register New Member"}
              </h2>
            </div>
            <button
              onClick={handleCancel}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
              title="Close form"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {formError && (
              <div className="mb-6 p-4 bg-danger-50 border-l-4 border-danger-500 rounded-lg animate-pulse">
                <p className="text-sm font-medium text-danger-900">{formError}</p>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
            {/* Personal Information Section */}
            <div>
              <label className="label font-semibold text-surface-900">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="label font-semibold text-surface-900">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="label font-semibold text-surface-900">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label font-semibold text-surface-900">Age *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                  required
                  min="10"
                  max="100"
                />
              </div>
              <div>
                <label className="label font-semibold text-surface-900">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="label font-semibold text-surface-900">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
              />
            </div>
            <div className="md:col-span-2">
              <label className="label font-semibold text-surface-900">Profile Photo URL</label>
              <input
                type="url"
                name="photoUrl"
                value={formData.photoUrl}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                placeholder="https://example.com/photo.jpg"
              />
            </div>

            {/* Section Divider */}
            <div className="md:col-span-2 my-6">
              <div className="border-t border-surface-200"></div>
              <p className="text-xs font-semibold text-surface-500 uppercase tracking-widest mt-4 mb-4">Plan & Trainer Assignment</p>
            </div>

            <div>
              <label className="label font-semibold text-surface-900">Assign Plan</label>
              <select
                name="planId"
                value={formData.planId}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
              >
                <option value="">-- Select a plan --</option>
                {plans.map((p) => (
                  <option key={p.planId} value={p.planId}>
                    {p.planName} • {p.durationMonths} months • ₹{p.price}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label font-semibold text-surface-900">Assign Trainer</label>
              <select
                name="trainerId"
                value={formData.trainerId}
                onChange={handleInputChange}
                className="w-full mt-2 px-4 py-3 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
              >
                <option value="">-- Select a trainer --</option>
                {trainers.map((t) => (
                  <option key={t.trainerId} value={t.trainerId}>
                    {t.name} • {t.specialization}
                  </option>
                ))}
              </select>
            </div>

            {/* Form Actions */}
            <div className="md:col-span-2 mt-8 flex justify-end gap-3 pt-4 border-t border-surface-200">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2.5 font-medium text-surface-700 bg-surface-100 hover:bg-surface-200 rounded-lg transition-colors"
                disabled={formLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                disabled={formLoading}
              >
                {formLoading
                  ? "Saving..."
                  : editingMember
                    ? "Update Member"
                    : "Complete Registration"}
              </button>
            </div>
            </form>
          </div>
        </Card>
      )}

      <Card className="flex flex-col">
        <div className="p-4 border-b border-surface-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-50 rounded-t-2xl">
          <form onSubmit={handleSearch} className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-surface-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
          <div className="flex items-center gap-2">
            <button className="btn-secondary btn-sm">
              <FiFilter /> Filter
            </button>
          </div>
        </div>

        <div className="table-container border-0 rounded-none rounded-b-2xl">
          {loading ? (
            <div className="p-8 text-center text-surface-500">
              Loading members...
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Member ID</th>
                  <th>Member Info</th>
                  <th>Plan & Expiry</th>
                  <th>Trainer</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {members.length > 0 ? (
                  members.map((member) => {
                    const status = getExpiryStatus(member.expiryDate);
                    return (
                      <tr key={member.memberId}>
                        <td className="font-mono text-sm text-surface-500">
                          #{member.memberId.toString().padStart(4, "0")}
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm overflow-hidden">
                              {member.photoUrl ? (
                                <img
                                  src={member.photoUrl}
                                  alt={member.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                getInitials(member.name)
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-surface-900">
                                {member.name}
                              </div>
                              <div className="text-xs text-surface-500 flex gap-2">
                                <span>{member.phone}</span>
                                <span>â€¢</span>
                                <span>{member.email}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="font-medium text-surface-800">
                            {member.planName || "No Plan"}
                          </div>
                          {member.expiryDate && (
                            <div
                              className={`text-xs mt-0.5 ${status.color === "warning" || status.color === "inactive" ? "text-danger-600 font-medium" : "text-surface-500"}`}
                            >
                              Exp: {formatDate(member.expiryDate)} (
                              {status.label})
                            </div>
                          )}
                        </td>
                        <td className="text-surface-700">
                          {member.trainerName || "Unassigned"}
                        </td>
                        <td>
                          <Badge
                            variant={
                              member.status === "ACTIVE" ? "active" : "inactive"
                            }
                          >
                            {member.status}
                          </Badge>
                        </td>
                        <td className="text-right relative">
                          <div className="inline-flex p-1.5 text-surface-400 hover:text-surface-700 rounded-lg transition-colors group">
                            <FiMoreVertical />
                            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-surface-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 divide-y divide-surface-100">
                              <button
                                onClick={() => handleEdit(member)}
                                className="w-full text-left px-4 py-2.5 text-sm text-surface-700 hover:bg-primary-50 hover:text-primary-700 flex items-center gap-2 font-medium transition-colors"
                              >
                                <FiEdit2 /> Edit Member
                              </button>
                              {member.status === "ACTIVE" && (
                                <button
                                  onClick={() =>
                                    handleDeactivate(member.memberId)
                                  }
                                  className="w-full text-left px-4 py-2.5 text-sm text-danger-600 hover:bg-danger-50 flex items-center gap-2 font-medium transition-colors"
                                >
                                  <FiTrash2 /> Deactivate
                                </button>
                              )}
                              {member.status === "INACTIVE" && (
                                <>
                                  <button
                                    onClick={() =>
                                      handleActivate(member.memberId)
                                    }
                                    className="w-full text-left px-4 py-2.5 text-sm text-success-600 hover:bg-success-50 flex items-center gap-2 font-medium transition-colors"
                                  >
                                    <FiCheckCircle /> Activate
                                  </button>
                                  <button
                                    onClick={() => openRenewalModal(member)}
                                    className="w-full text-left px-4 py-2.5 text-sm text-warning-600 hover:bg-warning-50 flex items-center gap-2 font-medium transition-colors"
                                  >
                                    <FiRefreshCw /> Renew Plan
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-8 text-center text-surface-500"
                    >
                      No members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      {/* Renewal Modal */}
      {showRenewalModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md border-0 shadow-xl animate-slide-in">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-warning-500 to-warning-600 px-6 py-4 rounded-t-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-warning-100 uppercase tracking-widest">Member Renewal</p>
                <h3 className="text-xl font-bold text-white mt-1">
                  {renewalMember?.name}
                </h3>
              </div>
              <button
                onClick={closeRenewalModal}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {renewalError && (
                <div className="mb-4 p-3 bg-danger-50 border-l-4 border-danger-500 rounded-lg">
                  <p className="text-sm text-danger-800">{renewalError}</p>
                </div>
              )}

              <form onSubmit={handleRenewal} className="space-y-4">
                <div>
                  <label className="label font-semibold text-surface-900">Current Plan</label>
                  <input
                    type="text"
                    value={renewalMember?.planName || "No Plan"}
                    disabled
                    className="w-full mt-2 px-4 py-2.5 bg-surface-100 border border-surface-200 rounded-lg text-surface-700 font-medium"
                  />
                </div>

                <div>
                  <label className="label font-semibold text-surface-900">Expiry Date</label>
                  <input
                    type="text"
                    value={
                      renewalMember?.expiryDate
                        ? formatDate(renewalMember.expiryDate)
                        : "N/A"
                    }
                    disabled
                    className="w-full mt-2 px-4 py-2.5 bg-surface-100 border border-surface-200 rounded-lg text-surface-700 font-medium"
                  />
                </div>

                <div className="border-t border-surface-200 my-4"></div>

                <div>
                  <label className="label font-semibold text-surface-900">
                    Select New Plan *
                  </label>
                  <select
                    value={renewalPlanId}
                    onChange={handleRenewalPlanChange}
                    className="w-full mt-2 px-4 py-2.5 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all font-medium"
                    required
                  >
                    <option value="">-- Select a plan --</option>
                    {plans.map((p) => (
                      <option key={p.planId} value={p.planId}>
                        {p.planName} • {p.durationMonths} months • ₹{p.price}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label font-semibold text-surface-900">Amount to Pay</label>
                  <div className="relative mt-2">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-600 font-semibold">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={renewalAmount}
                      onChange={(e) => setRenewalAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-2.5 bg-white border-2 border-surface-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all font-medium"
                      step="0.01"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6 pt-4 border-t border-surface-200">
                  <button
                    type="button"
                    onClick={closeRenewalModal}
                    className="flex-1 px-4 py-2.5 font-medium text-surface-700 bg-surface-100 hover:bg-surface-200 rounded-lg transition-colors"
                    disabled={renewalLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 font-medium text-white bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    disabled={renewalLoading}
                  >
                    <FiRefreshCw /> {renewalLoading ? "Processing..." : "Renew Now"}
                  </button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Members;
