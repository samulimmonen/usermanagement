import { Modal, Typography, Box, TextField, Grid, Button } from "@mui/material";
import type { User } from "../types/commonTypes";
import { useFormik } from "formik";
import * as yup from "yup";

interface EditUserModalProps {
  isOpen: boolean;
  handleClose: () => void;
  editingUser: User;
  updateUser: (user: User) => void;
  deleteUser: (id: number) => void;
  isLoading: boolean;
  isDeleteLoading: boolean;
}

//tyylit modal-komponentille
const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  overflow: "auto",
  height: "80%",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

//yup-skeema lomakkeen validointiin
const validationSchema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  name: yup
    .string()
    .min(2, "Name should be of minimum 2 characters length")
    .required("Name is required"),
  username: yup
    .string()
    .min(2, "Username should be of minimum 2 characters length")
    .required("Username is required"),
  address: yup.object({
    street: yup.string().required("Street is required"),
    city: yup.string().required("City is required"),
  }),
  company: yup.object({
    name: yup.string().required("Company name is required"),
  }),
});

export default function EditUserModal(props: EditUserModalProps) {
  const {
    isOpen,
    handleClose,
    updateUser,
    editingUser,
    deleteUser,
    isLoading,
    isDeleteLoading,
  } = props;

  const formik = useFormik({
    initialValues: {
      ...editingUser,
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        await updateUser(values);
        formik.resetForm();
        handleClose();
      } catch (err) {
        console.error(err);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Modal
        open={isOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            color="black"
            sx={{ mb: 2 }}
          >
            User information
          </Typography>
          <Box>
            <Grid container spacing={2}>
              <TextField
                required
                id="name"
                name="name"
                label="Name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
              <TextField
                required
                id="username"
                name="username"
                label="Username"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.username && Boolean(formik.errors.username)
                }
                helperText={formik.touched.username && formik.errors.username}
              />
              <TextField
                required
                id="email"
                name="email"
                label="Email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
              <TextField
                id="phone"
                name="phone"
                label="Phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
              />
              <TextField
                id="website"
                name="website"
                label="Website"
                value={formik.values.website}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.website && Boolean(formik.errors.website)}
                helperText={formik.touched.website && formik.errors.website}
              />
            </Grid>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h3"
              color="black"
              sx={{ mb: 2 }}
            >
              Address
            </Typography>
            <Grid container spacing={2}>
              <TextField
                required
                id="street"
                name="address.street"
                label="Street"
                value={formik.values.address.street}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.street &&
                  Boolean(formik.errors.address?.street)
                }
                helperText={
                  formik.touched.address?.street &&
                  formik.errors.address?.street
                }
              />
              <TextField
                required
                id="city"
                name="address.city"
                label="City"
                value={formik.values.address.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.city &&
                  Boolean(formik.errors.address?.city)
                }
                helperText={
                  formik.touched.address?.city && formik.errors.address?.city
                }
              />
              <TextField
                id="suite"
                name="address.suite"
                label="Suite"
                value={formik.values.address.suite}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.suite &&
                  Boolean(formik.errors.address?.suite)
                }
                helperText={
                  formik.touched.address?.suite && formik.errors.address?.suite
                }
              />
              <TextField
                id="zipcode"
                name="address.zipcode"
                label="Zipcode"
                value={formik.values.address.zipcode}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.zipcode &&
                  Boolean(formik.errors.address?.zipcode)
                }
                helperText={
                  formik.touched.address?.zipcode &&
                  formik.errors.address?.zipcode
                }
              />
            </Grid>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h3"
              color="black"
              sx={{ mb: 2 }}
            >
              Geo
            </Typography>
            <Grid container spacing={2}>
              <TextField
                id="lat"
                name="address.geo.lat"
                label="Latitude"
                value={formik.values.address.geo.lat}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.geo?.lat &&
                  Boolean(formik.errors.address?.geo?.lat)
                }
                helperText={
                  formik.touched.address?.geo?.lat &&
                  formik.errors.address?.geo?.lat
                }
              />
              <TextField
                id="lng"
                name="address.geo.lng"
                label="Longitude"
                value={formik.values.address.geo.lng}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.address?.geo?.lng &&
                  Boolean(formik.errors.address?.geo?.lng)
                }
                helperText={
                  formik.touched.address?.geo?.lng &&
                  formik.errors.address?.geo?.lng
                }
              />
            </Grid>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h4"
              color="black"
              sx={{ mb: 2 }}
            >
              Company
            </Typography>
            <Grid container spacing={2}>
              <TextField
                required
                id="companyName"
                name="company.name"
                label="Company Name"
                value={formik.values.company.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.company?.name &&
                  Boolean(formik.errors.company?.name)
                }
                helperText={
                  formik.touched.company?.name && formik.errors.company?.name
                }
              />
              <TextField
                id="catchPhrase"
                name="company.catchPhrase"
                label="Catch Phrase"
                value={formik.values.company.catchPhrase}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.company?.catchPhrase &&
                  Boolean(formik.errors.company?.catchPhrase)
                }
                helperText={
                  formik.touched.company?.catchPhrase &&
                  formik.errors.company?.catchPhrase
                }
              />
              <TextField
                id="bs"
                name="company.bs"
                label="BS"
                value={formik.values.company.bs}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.company?.bs &&
                  Boolean(formik.errors.company?.bs)
                }
                helperText={
                  formik.touched.company?.bs && formik.errors.company?.bs
                }
              />
            </Grid>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="success"
              type="submit"
              disabled={!formik.isValid}
              loading={isLoading}
              onClick={() => formik.handleSubmit()}
              sx={{ mt: 5 }}
            >
              Update user
            </Button>
            <Button
              variant="contained"
              color="error"
              type="submit"
              loading={isDeleteLoading}
              disabled={!formik.isValid}
              onClick={() => {
                deleteUser(editingUser.id);
              }}
              sx={{ mt: 5 }}
            >
              Delete user
            </Button>
            <Button
              variant="outlined"
              color="primary"
              type="button"
              onClick={() => {
                formik.resetForm();
                handleClose();
              }}
              sx={{ mt: 5 }}
            >
              Close
            </Button>
          </Box>
        </Box>
      </Modal>
    </form>
  );
}
