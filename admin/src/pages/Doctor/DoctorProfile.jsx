import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { dToken, profileData, getProfileData, setProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  if (!profileData) return null;

  return (
    <div className="flex flex-col gap-4 m-5">
      <div>
        <img
          className="bg-primary/80 w-full sm:max-w-64 rounded-lg"
          src={profileData.image || "/default-doctor.png"}
          alt={profileData.name || "Doctor Profile"}
        />
      </div>

      <div className="flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white">
        {/* ------- Doctor Info ------- */}
        <p className="flex items-center gap-2 text-3xl font-medium text-gray-700">
          {profileData.name}
        </p>

        <div className="flex items-center gap-2 mt-1 text-gray-600">
          <p>
            {profileData.degree} - {profileData.speciality}
          </p>
          <button className="py-0.5 px-2 border text-xs rounded-full">
            {profileData.experience}
          </button>
        </div>

        {/* -------- About -------- */}
        <div>
          <p className="flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3">
            About:
          </p>
          {isEdit ? (
            <textarea
              className="border rounded-md p-2 w-full text-sm text-gray-700"
              value={profileData.about}
              onChange={(e) =>
                setProfileData((prev) => ({ ...prev, about: e.target.value }))
              }
            />
          ) : (
            <p className="text-sm text-gray-600 max-w-[700px] mt-1">
              {profileData.about}
            </p>
          )}
        </div>

        {/* -------- Appointment Fee -------- */}
        <p className="text-gray-600 font-medium mt-4">
          Appointment fee:{" "}
          <span className="text-gray-800">
            {currency}{" "}
            {isEdit ? (
              <input
                type="number"
                className="border rounded-md px-2 py-1 w-20"
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                }
                value={profileData.fees}
              />
            ) : (
              profileData.fees
            )}
          </span>
        </p>

        {/* -------- Address -------- */}
        <div className="flex gap-2 py-2">
          <p>Address:</p>
          {isEdit ? (
            <div className="flex flex-col text-sm">
              <input
                type="text"
                className="border rounded-md px-2 py-1 mb-1"
                value={profileData.address?.line1 || ""}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
              />
              <input
                type="text"
                className="border rounded-md px-2 py-1"
                value={profileData.address?.line2 || ""}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
              />
            </div>
          ) : (
            <p className="text-sm">
              {profileData.address?.line1}
              <br />
              {profileData.address?.line2}
            </p>
          )}
        </div>

        {/* -------- Availability -------- */}
        <div className="flex gap-1 pt-2">
          <input
            checked={profileData.available || false}
            type="checkbox"
            id="available"
            onChange={(e) =>
              setProfileData((prev) => ({
                ...prev,
                available: e.target.checked,
              }))
            }
            disabled={!isEdit}
          />
          <label htmlFor="available">Available</label>
        </div>

        {/* -------- Action Buttons -------- */}
        <div className="mt-5 flex gap-3">
          {!isEdit ? (
            <button
              onClick={() => setIsEdit(true)}
              className="px-4 py-1 border border-primary text-sm rounded-full hover:bg-primary hover:text-white transition-all"
            >
              Edit
            </button>
          ) : (
            <>
              <button
                onClick={updateProfile}
                className="px-4 py-1 border border-green-500 text-sm rounded-full hover:bg-green-500 hover:text-white transition-all"
              >
                Save
              </button>
              <button
                onClick={() => {
                  getProfileData(); // revert changes
                  setIsEdit(false);
                }}
                className="px-4 py-1 border border-gray-400 text-sm rounded-full hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
