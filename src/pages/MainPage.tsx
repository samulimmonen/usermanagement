import "../App.css";
import api from "../api/baseApi";
import { useState, useEffect } from "react";
import type { User } from "../types/commonTypes";
import Box from "@mui/material/Box";
import UserTable from "../components/UserTable";
import { Button, Container, Grid, Typography } from "@mui/material";
import AddUserModal from "../components/AddUserModal";
import EditUserModal from "../components/EditUserModal";
import { ToastContainer, toast } from "react-toastify";

//olio, jota käytetään lomakkeen aloitusarvoina
const emptyUserData: User = {
  id: 0,
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  address: {
    street: "",
    suite: "",
    city: "",
    zipcode: "",
    geo: {
      lat: "",
      lng: "",
    },
  },
  company: {
    name: "",
    catchPhrase: "",
    bs: "",
  },
};

function MainPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User>(emptyUserData);
  const [totalAmount, setTotalAmount] = useState(users.length);
  const [page, setPage] = useState(0);

  //latauksen tila
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  //lisäysmodalin avaus/sulku
  const handleAddOpen = () => setIsAddModalOpen(true);
  const handleAddClose = () => setIsAddModalOpen(false);

  //muokkausmodalin avaus/sulku
  const handleEditOpen = (user: User) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
  };
  const handleEditClose = () => {
    setIsEditModalOpen(false);
    setEditingUser(emptyUserData);
  };

  //hae käyttäjät
  useEffect(() => {
    const getUsers = async () => {
      setIsLoading(true);
      try {
        const users = await api.getUsers();
        setUsers(users);
      } catch (err) {
        console.error(err);
        setIsLoading(false);
      }
      setIsLoading(false);
    };

    getUsers();
  }, []);

  //käyttäjän lisäys
  const addUser = async (user: Omit<User, "id">) => {
    setIsLoading(true);
    try {
      const newUser = await api.addUser(user);
      setUsers((prev) => {
        return [...prev, { ...newUser, id: totalAmount + 1 }];
      });
      setTotalAmount((prev) => prev + 1);
      setIsLoading(false);
      toast.success("User added successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add user.");
      setIsLoading(false);
    }
  };

  //käyttäjän päivitys
  const updateUser = async (user: User) => {
    setIsLoading(true);
    try {
      if (!editingUser) return;
      const updatedUser = await api.updateUser(editingUser.id, user);
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? updatedUser : u)),
      );
      setIsLoading(false);
      toast.success("User updated successfully!");
    } catch (err) {
      setIsLoading(false);
      toast.error("Failed to update user.");
      console.error(err);
    }
  };

  //käyttäjän poisto
  const deleteUser = async (id: number) => {
    setIsDeleteLoading(true);
    try {
      await api.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setIsDeleteLoading(false);
      handleEditClose();
      toast.success("User deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete user.");
      setIsDeleteLoading(false);
    }
  };

  return (
    <Container>
      <ToastContainer />
      {users && !isLoading && !isDeleteLoading && (
        <>
          <Box sx={{ display: "flex" }}>
            <Grid
              container
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="h4" component="h1" sx={{ margin: 2 }}>
                User Management
              </Typography>
              <Button
                variant="contained"
                onClick={() => {
                  handleAddOpen();
                }}
              >
                Add user
              </Button>
            </Grid>
          </Box>
          {users && (
            <UserTable
              users={users}
              editingUser={editingUser}
              isLoading={isLoading}
              handleEditOpen={handleEditOpen}
              page={page}
              setPage={setPage}
            />
          )}
        </>
      )}
      <AddUserModal
        isOpen={isAddModalOpen}
        handleClose={handleAddClose}
        addUser={addUser}
        isLoading={isLoading}
      />
      <EditUserModal
        isOpen={isEditModalOpen}
        deleteUser={deleteUser}
        handleClose={handleEditClose}
        updateUser={updateUser}
        editingUser={editingUser}
        isLoading={isLoading}
        isDeleteLoading={isDeleteLoading}
      />
    </Container>
  );
}

export default MainPage;
