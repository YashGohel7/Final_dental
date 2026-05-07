import React from "react";

const ResentAppointmentTableData = ({prod}) => {
  
  if (!prod || prod.length === 0) {
    return (
      <tr>
        <td colSpan="8" className="text-center">No appointments found</td>
      </tr>
    );
  }
  
  let bookingList = prod.map((item, i) => {
    return (
      <tr key={i}>
        <td>{item.name}</td>
        <td>{item.customerNumber}</td>
        <td>{item.doctorId?.firstName || 'N/A'}</td>
        <td>{item.description}</td>
        <td>{item.time}</td>
        <td>
          <span className={`badge ${item.paymentStatus === 'Success' ? 'bg-success' : 
            item.paymentStatus === 'Failed' ? 'bg-danger' : 'bg-warning'}`}>
            {item.paymentStatus}
          </span>
        </td>
        <td>{item.razorpayPaymentId || 'N/A'}</td>
        <td>{new Date(item.date).toLocaleDateString()}</td>
      </tr>
    );
  });
  return (
    <>
      {bookingList}
    </>
  );
};

export default ResentAppointmentTableData;
