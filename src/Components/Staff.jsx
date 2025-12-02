import {useState, useEffect} from 'react';
import Card from './Card.jsx';

const Staff = () => {
    const [staffData, setStaffData] = useState(null);
    const dataURL = "http://127.0.0.1:5000/api/staff";

    useEffect(() => {
        fetch(dataURL)
            .then(response => response.json())
            .then(data => {
                setStaffData(data);
                console.dir(data);
            })
    }, [])

    return (
        <div>
            <h2>Staff List</h2>
            {staffData ? (staffData.map((staff, index) => (
                <div key={index}>
                    <Card cardName={staff.id} cardDescription={staff.first_name} />
                </div>
            )
            )) : (<p>data is loading</p>)
            }
        </div>
    )
}

export default Staff;