import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {

	const [dtoken, setDToken] = useState(localStorage.getItem('dtoken')?localStorage.getItem('dtoken'):'');

	const backendUrl = import.meta.env.VITE_BACKEND_URL;

	const [appointments, setAppointments] = useState([]);
	const [dashData, setDashData] = useState(false);
	const [profileData, setProfileData] = useState(false);

	const getAllAppointments = async() => {
		try {
			const {data} = await axios.get(backendUrl + '/api/doctor/appointments', {headers:{dtoken}})
			if(data.success){
				setAppointments(data.appointments.reverse());
				console.log(data.appointments);
			} else {
				toast.error(data.message)
			}
		} catch (error) {
			toast.error(error.message)
			console.log(error);
		}
	}
	const cancelAppointment = async(appointmentId) => {
		try {
			const {data} = await axios.post(backendUrl + '/api/doctor/cancel-appointment', {appointmentId}, {headers:{dtoken}});
			if(data.success){
				getAllAppointments();
				getDashData();
				toast.success(data.message)
			} else {
				toast.error(data.message)
			}
		} catch (error) {
			console.log(error);
			toast.error(error.message)
		}
	}
	const completeAppointment = async(appointmentId) => {
		try {
			const {data} = await axios.post(backendUrl + '/api/doctor/complete-appointment', {appointmentId}, {headers:{dtoken}});

			if(data.success){
				getAllAppointments();
				toast.success(data.message);
			} else{
				toast.error(data.message);
			}
		} catch (error) {
			console.log(error);
			toast.error(error.message);
		}
	}
	const getDashData = async() => {
		try {
			const {data} = await axios.get(backendUrl + '/api/doctor/dashboard', {headers:{dtoken}});

			if(data.success){
				setDashData(data.dashData);
				console.log(data.dashData);
			} else {
				toast.error(data.message);
			}
		} catch (error) {
			console.log(error);
			toast.error(error.message);
		}
	}

	const getDoctorProfile = async() => {
		try {
			const {data} = await axios.get(backendUrl + '/api/doctor/profile', {headers:{dtoken}});

			if(data.success){
				setProfileData(data.doctorProfile);
				console.log(data.doctorProfile);
			} else {
				toast.error(data.message);
			}
		} catch (error) {
			console.log(error);
			toast.error(error.message);
		}
	}

	const value = {setDToken, dtoken, backendUrl, getAllAppointments, appointments, setAppointments, completeAppointment, cancelAppointment, getDashData, dashData, getDoctorProfile, profileData, setProfileData}

	return (
		<DoctorContext.Provider value={value}>
			{props.children}
		</DoctorContext.Provider>
	)

}

export default DoctorContextProvider;