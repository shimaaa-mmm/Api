import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Components/header/Header"; 
import UserForm from "./Components/UserForm/UserForm";
import UserList from "./Components/UserList/UserList";
import Footer from "./Components/footer/footer";

const initialForm = {
  firstName: "",
  lastName: "",
  religion: "",
  phone: "",
  email: "",
  skills: [],
  englishLevel: "",
  address: "",
};

export default function App() {
  const [formData, setFormData] = useState(initialForm);
  const [list, setList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const { data } = await axios.get(
        "https://688f726bf21ab1769f893e50.mockapi.io/api/v1/users"
      );
      setList(data);
      setUserCount(data.length);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      try {
        const { data: updatedUser } = await axios.put(
          `https://688f726bf21ab1769f893e50.mockapi.io/api/v1/users/${editingId}`,
          formData
        );
        setList((prev) =>
          prev.map((item) => (item.id === editingId ? updatedUser : item))
        );
        setEditingId(null);
      } catch (err) {
        console.error("Error updating user:", err);
      }
    } else {
      try {
        const { data: newUser } = await axios.post(
          "https://688f726bf21ab1769f893e50.mockapi.io/api/v1/users",
          formData
        );
        setList((prev) => [...prev, newUser]);
        setUserCount((count) => count + 1);
      } catch (err) {
        console.error("Error adding user:", err);
      }
    }

    setFormData(initialForm);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://688f726bf21ab1769f893e50.mockapi.io/api/v1/users/${id}`
      );
      setList((prev) => prev.filter((item) => item.id !== id));
      setUserCount((count) => count - 1);
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  const handleEdit = (item) => {
    const formValues = {
      firstName: item.firstName || item.shima || "",
      lastName: item.lastName || item.mohamadi || "",
      religion: item.religion || "",
      phone: item.phone || item["0910936567"] || "",
      email: item.email || "",
      skills: item.skills || [],
      englishLevel: item.englishLevel || "",
      address: item.address || "",
    };
    setFormData(formValues);
    setEditingId(item.id);
  };

  return (
    <div className="">
      <Header />
      <div className="flex flex-col md:flex-row gap-8 rounded-xl bg-[#ffff] mt-9 p-6">
        <UserForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editingId={editingId}
        />
        <UserList
          list={list}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          userCount={userCount}
        />
      </div>
      <Footer/>
    </div>
  );
}
