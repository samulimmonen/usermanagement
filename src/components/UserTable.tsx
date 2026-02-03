import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import type { User } from "../types/commonTypes";
import {
  Box,
  CircularProgress,
  IconButton,
  TableFooter,
  TablePagination,
  TablePaginationActions,
} from "@mui/material";
import { useState } from "react";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

interface UserTableProps {
  users: User[];
  editingUser?: User | null;
  handleEditOpen: (user: User) => void;
  isLoading: boolean;
  page: number;
  setPage: (page: number) => void;
}

export default function UserTable(props: UserTableProps) {
  const { users, isLoading, handleEditOpen, page, setPage } = props;

  //rivit per sivu
  const [rowsPerPage, setRowsPerPage] = useState(5);

  //tyhjien rivien määrä taulukossa, jotta korkeus pysyy samana viimeisellä sivulla
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - users.length) : 0;

  //käsittelijä sivun vaihtamiselle
  const handleChangePage = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  //käsittelijä rivien määrän vaihtamiselle per sivu
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{ margin: 2, border: 10, borderColor: "black", overflow: "auto" }}
      >
        <Box sx={{ width: "100%", display: "table", tableLayout: "fixed" }}>
          <Table>
            <TableHead
              sx={{
                backgroundColor: "lightgray",
                borderBottom: 5,
                borderColor: "black",
              }}
            >
              <TableRow>
                <TableCell align="left">Name</TableCell>
                <TableCell align="center">Username</TableCell>
                <TableCell align="center">Email</TableCell>
                <TableCell align="center">Company</TableCell>
                <TableCell align="right">More</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users && users.length === 0 && !isLoading && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No users available
                  </TableCell>
                </TableRow>
              )}
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              )}
              {(rowsPerPage > 0
                ? users.slice(
                    page * rowsPerPage,
                    page * rowsPerPage + rowsPerPage,
                  )
                : users
              ).map((row) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="left">{row.name}</TableCell>
                  <TableCell align="center">{row.username}</TableCell>
                  <TableCell align="center">{row.email}</TableCell>
                  <TableCell align="center">{row.company.name}</TableCell>
                  <TableCell align="right">
                    {
                      <IconButton
                        onClick={() => {
                          handleEditOpen(row);
                        }}
                      >
                        <PlayArrowIcon />
                      </IconButton>
                    }
                  </TableCell>
                </TableRow>
              ))}
              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
            <TableFooter
              sx={{
                borderTop: 5,
                borderColor: "black",
              }}
            >
              <TableRow>
                <TablePagination
                  colSpan={3}
                  count={users.length}
                  rowsPerPageOptions={[2, 5, 10]}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(event, page) => {
                    handleChangePage(event, page);
                  }}
                  slotProps={{
                    select: {
                      inputProps: {
                        "aria-label": "rows per page",
                      },
                      native: true,
                    },
                  }}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  ActionsComponent={TablePaginationActions}
                />
              </TableRow>
            </TableFooter>
          </Table>
        </Box>
      </TableContainer>
    </>
  );
}
