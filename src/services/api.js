import axios from 'axios';

const api=axios.create({
    baseURL:'https://692b02547615a15ff24e6f39.mockapi.io',
});

export default api;

// POST 
export const createSubmission=(data) => api.post('/submissions',data);

// GET all
export const getSubmissions = () => api.get("/submissions");

// GET one
export const getSubmission = (id) => api.get(`/submissions/${id}`);

// UPDATE
export const updateSubmission = (id, data) =>
  api.put(`/submissions/${id}`, data);

// DELETE
export const deleteSubmission = (id) =>
  api.delete(`/submissions/${id}`);

const loadData = async () =>{
    const res= await getSubmission(1);
    
    console.log(res.data)
}

loadData();