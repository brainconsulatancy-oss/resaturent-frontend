import React from "react";
import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/workspace/PageHeader";
import { FaUtensils, FaMapMarkerAlt, FaBell, FaCloudUploadAlt, FaShieldAlt, FaLock, FaKey, FaCheckCircle } from "react-icons/fa";

export const UserProfile = () => {
  const { user } = useAuth();
  const preferenceItems = [
    { icon: FaUtensils, title: "Dietary", value: "Vegetarian, No peanuts", action: "Saved", color: "text-[var(--success)]" },
    { icon: FaMapMarkerAlt, title: "Default Location", value: "Downtown Branch", action: "Change", color: "text-[var(--warning)]" },
    { icon: FaBell, title: "Notifications", value: "Promos, Order updates", action: "Manage", color: "text-[var(--warning)]" },
  ];

  const savedAddresses = [
    { label: "Home", address: "221B Baker Street, London NW1 6XE", default: true },
    { label: "Work", address: "45 High Street, London EC1A 1BB", default: false },
  ];

  return (
    <div className="ws-profile-page space-y-10">
      <PageHeader title="Your profile." description="The little details that make every visit feel more like you." />

      <div className="grid grid-cols-1 lg:grid-cols-[35%_60%] gap-10">
        <div className="ws-panel p-6 sm:p-8 flex flex-col items-center text-center">
          <div className="w-28 h-28 rounded-full bg-[#e4e7d6] border border-[#d4d6c9] grid place-items-center text-3xl font-serif italic text-[#24382c]">
            {(user?.name || "G").slice(0, 1).toUpperCase()}
          </div>
          <button className="flex items-center gap-2 mt-3 text-[#b83d27] hover:underline font-medium text-xs">
            <FaCloudUploadAlt size={15} /> Change Photo
          </button>
          <h2 className="ws-profile-name mt-4">{user?.name || "Your account"}</h2>
          <p className="text-[#62685e] text-xs">Your guest account</p>

          <div className="flex justify-around w-full mt-6 bg-[#eeefe4] border border-[#d4d6c9] p-3 rounded-lg">
            <div className="text-center">
              <p className="text-2xl font-serif text-[#24382c]">27</p>
              <p className="text-xs text-[#62685e]">Orders</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-serif text-[#b83d27]">3,420</p>
              <p className="text-xs text-[#62685e]">Points</p>
            </div>
          </div>

          <button className="ws-primary w-full mt-6">
            Redeem Rewards
          </button>
        </div>

        <div className="ws-panel p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl text-[#24382c]">Personal Information</h2>
            <button className="ws-primary">
              Save Changes
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-1.5">Name</label>
              <input type="text" defaultValue={user?.name || ""} aria-label="Your name" className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block mb-1.5">Email</label>
              <input type="email" defaultValue={user?.email || ""} aria-label="Your email" className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block mb-1.5">Phone</label>
              <input type="tel" defaultValue={user?.phone || ""} aria-label="Your phone" className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block mb-1.5">Address</label>
              <input type="text" defaultValue="221B Baker Street, London" className="w-full px-3 py-2" />
            </div>
          </div>
        </div>
      </div>

      <div className="ws-panel p-6 sm:p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl text-[#24382c]">Preferences</h2>
          <button className="text-xs text-[#b83d27] hover:underline font-medium">Update</button>
        </div>
        <div className="space-y-5">
          {preferenceItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-[#eeefe4] border border-[#d4d6c9] p-3 rounded-lg">
                  <item.icon className="text-[#62685e]" size={18} />
                </div>
                <div>
                  <p className="font-medium text-[#24382c]">{item.title}</p>
                  <p className="text-xs text-[#62685e]">{item.value}</p>
                </div>
              </div>
              <button className={`font-medium text-xs ${item.color}`}>{item.action}</button>
            </div>
          ))}
        </div>
      </div>

      <div className="ws-panel p-6 sm:p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl text-[#24382c]">Security</h2>
          <button className="text-xs text-[#b83d27] hover:underline font-medium">Edit</button>
        </div>
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FaShieldAlt className="text-[#62685e]" size={18} />
              <div>
                <p className="font-medium text-[#24382c]">Login Email</p>
                <p className="text-xs text-[#62685e]">{user?.email || "alex.carter@email.com"}</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[var(--success)] text-xs font-medium">
              <FaCheckCircle size={13} /> Verified
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FaLock className="text-[#62685e]" size={18} />
              <div>
                <p className="font-medium text-[#24382c]">Password</p>
                <p className="text-xs text-[#62685e]">Last changed 3 months ago</p>
              </div>
            </div>
            <button className="text-[#b83d27] hover:underline font-medium text-xs">Update</button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FaKey className="text-[#62685e]" size={18} />
              <div>
                <p className="font-medium text-[#24382c]">Two-Factor</p>
                <p className="text-xs text-[#62685e]">SMS • +1 202 **** 0184</p>
              </div>
            </div>
            <button className="text-[#b83d27] hover:underline font-medium text-xs">Configure</button>
          </div>
        </div>
      </div>

      <div className="ws-panel p-6 sm:p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl text-[#24382c]">Saved Addresses</h2>
          <button className="text-xs text-[#b83d27] hover:underline font-medium">Add New</button>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {savedAddresses.map((addr, index) => (
            <div key={index} className={`border rounded-lg p-5 flex flex-col justify-between ${addr.default ? "border-[#a8b597] bg-[#e9ecde]/60" : "border-[#d4d6c9] bg-[#fcfaf4]"}`}>
              <div>
                <h3 className="text-xl text-[#24382c] flex items-center justify-between">
                  {addr.label}
                  {addr.default && (
                    <span className="text-xs bg-[#e4e7d6] text-[#24382c] px-2.5 py-0.5 rounded-full font-sans font-medium">Default</span>
                  )}
                </h3>
                <p className="text-xs text-[#62685e] mt-1">{addr.address}</p>
              </div>
              <div className="flex justify-end gap-4 mt-4">
                <button className="text-xs text-[#62685e] hover:text-[#24382c] font-medium">Edit</button>
                <button className="text-xs text-[#a14532] hover:underline font-medium">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="ws-panel p-6 sm:p-8">
          <h2 className="text-2xl text-[#24382c] mb-4">Billing Information</h2>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-[#62685e]">Name</p>
              <p className="text-[#24382c]">{user?.name || "Alex Carter"}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#62685e]">Address</p>
              <p className="text-[#24382c]">221B Baker Street, London NW1 6XE</p>
            </div>
          </div>
          <div className="flex justify-end gap-4 mt-4">
            <button className="text-xs text-[#62685e] hover:text-[#24382c] font-medium">Edit</button>
            <button className="text-xs text-[#a14532] hover:underline font-medium">Remove</button>
          </div>
        </div>

        <div className="ws-panel p-6 sm:p-8">
          <h2 className="text-2xl text-[#24382c] mb-4">Payment Method</h2>
          <p className="text-xs text-[#62685e]">You have not added a payment method.</p>
        </div>
      </div>
    </div>
  );
};
