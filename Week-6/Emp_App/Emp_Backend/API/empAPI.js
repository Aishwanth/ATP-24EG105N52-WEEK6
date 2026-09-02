import exp from "express"
import {EmpModel} from "../models/empModel.js"
import { isDatabaseConnected } from "../databaseState.js";


export const empApp=exp.Router()
const memoryEmployees = [];

// CREATE EMP
empApp.post("/employees", async (req, res) => {
  const newEmp = req.body;
  if (!isDatabaseConnected) {
    if (memoryEmployees.some((employee) => employee.email === newEmp.email)) {
      return res.status(409).json({ message: "error occurred", error: "Email already exists" });
    }
    memoryEmployees.push({ ...newEmp, _id: crypto.randomUUID() });
    return res.status(201).json({ message: "Emp created" });
  }
  const empDoc = new EmpModel(newEmp);
  await empDoc.save();
  res.status(201).json({ message: "Emp created" });
});

//READ ALL EMPS
empApp.get("/employees", async (req, res) => {
  if (!isDatabaseConnected) {
    return res.status(200).json({ message: "list of employees", payload: memoryEmployees });
  }
  let empList = await EmpModel.find();
  res.status(200).json({ message: "list of employees", payload: empList });
});

//UPDATE EMP ID
empApp.put("/employees/:id", async (req, res) => {
  const modifiedEmp = req.body;
  if (!isDatabaseConnected) {
    const employeeIndex = memoryEmployees.findIndex((employee) => employee._id === req.params.id);
    if (employeeIndex === -1) return res.status(404).json({ message: "employee not found" });
    memoryEmployees[employeeIndex] = { ...memoryEmployees[employeeIndex], ...modifiedEmp };
    return res.status(200).json({ message: "employee updated", payload: memoryEmployees[employeeIndex] });
  }
  //find and update
  let updatedEmp = await EmpModel.findByIdAndUpdate(
    req.params.id,
    {
      $set: { ...modifiedEmp },
    },
    { returnDocument: "after" },
  );
  if (!updatedEmp) {
    return res.status(404).json({ message: "employee not found" });
  }
  res.status(200).json({ message: "employee updated", payload: updatedEmp });
});

// DELETE EMP BY ID
empApp.delete("/employees/:id", async (req, res) => {
  if (!isDatabaseConnected) {
    const employeeIndex = memoryEmployees.findIndex((employee) => employee._id === req.params.id);
    if (employeeIndex === -1) return res.status(404).json({ message: "employee not found" });
    const [deletedEmp] = memoryEmployees.splice(employeeIndex, 1);
    return res.status(200).json({ message: "employee deleted", payload: deletedEmp });
  }
  let deletedEmp = await EmpModel.findByIdAndDelete(req.params.id);
  if (!deletedEmp) {
    return res.status(404).json({ message: "employee not found" });
  }
  res.status(200).json({ message: "employee deleted", payload: deletedEmp });
});







