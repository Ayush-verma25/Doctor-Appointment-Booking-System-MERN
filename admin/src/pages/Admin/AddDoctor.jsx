import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    experience: "1 Year",
    fees: "",
    about: "",
    speciality: "General physician",
    degree: "",
    address1: "",
    address2: "",
  });

  const { backendUrl, aToken } = useContext(AdminContext);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!docImg) {
      return toast.error("Please upload doctor image");
    }

    if (formData.fees <= 0) {
      return toast.error("Fees must be a positive number");
    }

    try {
      setIsSubmitting(true);
      const dataToSend = new FormData();

      dataToSend.append("image", docImg);
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "address1" || key === "address2") return;
        dataToSend.append(key, value);
      });

      dataToSend.append(
        "address",
        JSON.stringify({
          line1: formData.address1,
          line2: formData.address2,
        })
      );

      // Debug: log all form data
      for (let [key, value] of dataToSend.entries()) {
        console.log(`${key}:`, value);
      }

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        dataToSend,
        {
          headers: {
            aToken,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.success) {
        toast.success(data.message);
        // Reset form
        setFormData({
          name: "",
          email: "",
          password: "",
          experience: "1 Year",
          fees: "",
          about: "",
          speciality: "General physician",
          degree: "",
          address1: "",
          address2: "",
        });
        setDocImg(null);
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to add doctor");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Add Doctor</p>

      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll">
        {/* Doctor Image Upload */}
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="doc-img" className="cursor-pointer">
            <img
              className="w-16 h-16 object-cover bg-gray-100 rounded-full"
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt="Doctor"
            />
          </label>
          <input
            onChange={(e) => setDocImg(e.target.files[0])}
            type="file"
            id="doc-img"
            hidden
            accept="image/*"
          />
          <p>
            Upload Doctor <br />
            Picture
          </p>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          {/* Left Section */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <InputField
              label="Doctor Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              required
            />

            <InputField
              label="Doctor Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />

            <InputField
              label="Doctor Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />

            <SelectField
              label="Experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              options={Array.from({ length: 10 }, (_, i) => `${i + 1} Year`)}
            />

            <InputField
              label="Fees"
              name="fees"
              type="number"
              value={formData.fees}
              onChange={handleChange}
              placeholder="Fees"
              required
              min="1"
            />
          </div>

          {/* Right Section */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <SelectField
              label="Speciality"
              name="speciality"
              value={formData.speciality}
              onChange={handleChange}
              options={[
                "General physician",
                "Gynecologist",
                "Dermatologist",
                "Pediatricians",
                "Neurologist",
                "Gastroenterologist",
              ]}
            />

            <InputField
              label="Education"
              name="degree"
              type="text"
              value={formData.degree}
              onChange={handleChange}
              placeholder="Degree / Education"
              required
            />

            <div className="flex flex-col gap-1">
              <p>Address</p>
              <input
                onChange={handleChange}
                name="address1"
                value={formData.address1}
                className="border rounded px-3 py-2"
                type="text"
                placeholder="Address line 1"
                required
              />
              <input
                onChange={handleChange}
                name="address2"
                value={formData.address2}
                className="border rounded px-3 py-2"
                type="text"
                placeholder="Address line 2"
              />
            </div>
          </div>
        </div>

        {/* About */}
        <div>
          <p className="mt-4 mb-2">About Doctor</p>
          <textarea
            onChange={handleChange}
            name="about"
            value={formData.about}
            className="w-full px-4 pt-2 border rounded"
            placeholder="About Doctor"
            rows={5}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`${
            isSubmitting ? "bg-gray-400" : "bg-primary"
          } px-10 py-3 mt-4 text-white rounded-full transition duration-200`}
        >
          {isSubmitting ? "Adding..." : "Add Doctor"}
        </button>
      </div>
    </form>
  );
};

// Small Reusable Components
const InputField = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    <p>{label}</p>
    <input {...props} className="border rounded px-3 py-2" />
  </div>
);

const SelectField = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-1">
    <p>{label}</p>
    <select {...props} className="border rounded px-3 py-2">
      {options.map((opt, i) => (
        <option key={i} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default AddDoctor;
