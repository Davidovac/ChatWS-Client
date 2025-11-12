import axios from 'axios';

let axiosConfig = axios.create({
  baseURL: 'http://localhost:5223/api'
});

export const sendMessage = async (name, message) => {
  const response = await axiosConfig.post(`/Notification`, {name: name, message: message});
  return response;
}