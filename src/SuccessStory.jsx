import { useState, useRef } from "react";
import { ToastContainer, toast} from "react-toastify";
import db from "./Firebase.jsx";
import { ref, set } from  "firebase/database";

function SuccessStory()
{
	const rName = useRef();
	const rCompany = useRef();
	const rSalary = useRef();

	const [name, setName] = useState("");
	const [company, setCompany] = useState("");
	const [salary, setSalary] = useState("");
	const [msg, setMsg] = useState("");

	const hName = (event) => { setName(event.target.value);  }
	const hCompany = (event) => { setCompany(event.target.value);  }
	const hSalary = (event) => { setSalary(event.target.value);  }

	const save = (event) => {
		event.preventDefault();

		if (name === "")
		{
			toast.error("please enter name");
			setMsg("");
			rName.current.focus();
			return;
		}

		if (company === "")
		{
			toast.error("please enter company name");
			setMsg("");
			rCompany.current.focus();
			return;
		}

		if (salary === "")
		{
			toast.error("please enter salary");
			setMsg("");
			rSalary.current.focus();
			return;
		}
		
		let data = { name, company, salary};
		let node =  name + " " + new Date().toString();
		let r = ref(db, "ss/" + node);
		set(r, data);
		setMsg("congrats for the job");
		setName("");
		setCompany("");
		setSalary("");
		rName.current.focus();
	}

	return(
	<>
		<h1> Success Story App </h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={ save }>	
				<input type="text"
					placeholder="Enter Your Name"
					ref = { rName }
					onChange = { hName }
					value = { name }
				/>
				<br/><br/>
				<input type="text"
					placeholder="Enter Company Name"
					ref = { rCompany }
					onChange = { hCompany }
					value = { company }
				/>
				<br/><br/>
				<input type="number"
					step="0.01"
					placeholder="Enter Salary"
					ref = { rSalary }
					onChange = { hSalary }
					value = { salary }
				/>
				<br/><br/>
				<input type="submit"
				/>
			</form>
			<h2> { msg } </h2>
		</div>
	</>
	);
}

export default SuccessStory;


