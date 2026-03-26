import React, { useState, useContext } from "react";
import { Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import { RoomContext } from "../context/RoomContext";

const BookingModal = ({ isOpen, closeModal }) => {
  const { checkIn, setCheckIn, checkOut, setCheckOut, adults, setAdults, kids, setKids } = useContext(RoomContext);
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <Dialog open={isOpen} onClose={closeModal} maxWidth="sm" fullWidth sx={{
      "& .MuiBackdrop-root": { 
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(8px)"
      }
    }}>
      {/* Modal Header */}
      <DialogTitle>Step {step}: {step === 1 ? "Select Date" : step === 2 ? "Choose Room" : step === 3 ? "Confirm Guests" : step === 4 ? "Payment Details" : "Review & Submit"}</DialogTitle>
      <DialogContent>
        {/* {step === 1 && <p>Select your check-in and check-out dates.</p>} */}
        {step === 1 && (
          <div>
            <p>Select your check-in and check-out dates.</p>

            <label>Check-In Date:</label>
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            <label>Check-Out Date:</label>
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            <label>Adults:</label>
            <input type="number" value={adults} onChange={(e) => setAdults(Number(e.target.value))} min="1" />
            <label>Kids:</label>
            <input type="number" value={kids} onChange={(e) => setKids(Number(e.target.value))} min="0" />
          </div>
        )}

        {step === 2 && <p>Choose an available room.</p>}
        {step === 3 && <p>Enter guest details.</p>}
        {step === 4 && <p>Enter payment details.</p>}
        {step === 5 && <p>Review your booking.</p>}
      </DialogContent>
      
      {/* Navigation Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "16px" }}>
        {step > 1 && <Button onClick={prevStep} variant="contained" color="secondary">Back</Button>}
        {step < 5 && <Button onClick={nextStep} variant="contained" color="primary">Next</Button>}
        {step === 5 && <Button onClick={closeModal} variant="contained" color="success">Confirm Booking</Button>}
      </div>
    </Dialog>
  );
};

export default BookingModal;