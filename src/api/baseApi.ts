import axios from "axios";
import type { User } from "../types/commonTypes";

class BaseApi {
  async getUsers(page?: number) {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
      {
        params: { page: page },
      },
    );
    return response?.data as User[];
  }
  async addUser(user: Omit<User, "id">) {
    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      user,
    );
    return response?.data as User;
  }

  async deleteUser(id: number) {
    const response = await axios.delete(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );
    return response?.data as User;
  }

  async updateUser(id: number, user: User) {
    const response = await axios.put(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      user,
    );
    return response?.data as User;
  }
}

const api = new BaseApi();
export default api;
