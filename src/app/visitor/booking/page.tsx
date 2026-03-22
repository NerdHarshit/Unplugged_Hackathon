"use client";

import TopBar from "@/components/layout/TopBar";
import { safariSlots, seatLayout } from "@/lib/data";
import { useState } from "react";
import {
  Calendar,
  Check,
  CreditCard,
  MapPin,
  Truck,
  User,
} from "lucide-react";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [bookingComplete, setBookingComplete] = useState(false);

  const handleSeatToggle = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const handleBooking = () => {
    setBookingComplete(true);
    setStep(4);
  };

  const selectedSlotData = safariSlots.find((s) => s.id === selectedSlot);

  return (
    <>
      <TopBar
        role="visitor"
        pageTitle="Book Safari Tickets"
        pageSubtitle="Select your preferred safari experience"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
          {/* Step Indicator */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-4">
            <div className="flex items-center justify-between max-w-lg mx-auto">
              {[
                { n: 1, label: "Select Slot", icon: Calendar },
                { n: 2, label: "Choose Seats", icon: User },
                { n: 3, label: "Payment", icon: CreditCard },
                { n: 4, label: "Confirmed", icon: Check },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                        step >= s.n
                          ? "bg-safari-500 text-white shadow-md shadow-safari-200"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {step > s.n ? (
                        <Check size={16} />
                      ) : (
                        <s.icon size={16} />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-medium mt-1 ${
                        step >= s.n ? "text-safari-600" : "text-slate-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < 3 && (
                    <div
                      className={`w-12 sm:w-20 h-0.5 mx-1 rounded-full ${
                        step > s.n ? "bg-safari-500" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Select Slot */}
          {step === 1 && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-800">
                Available Safari Slots
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {safariSlots.map((slot) => (
                  <button
                    key={slot.id}
                    disabled={slot.seatsAvailable === 0}
                    onClick={() => setSelectedSlot(slot.id)}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${
                      selectedSlot === slot.id
                        ? "border-safari-500 bg-safari-50 shadow-md"
                        : slot.seatsAvailable === 0
                        ? "border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed"
                        : "border-slate-200 bg-white hover:border-safari-200 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold text-slate-800">
                        {slot.time}
                      </span>
                      {slot.recommended && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-earth-100 text-earth-700">
                          ⭐ Best
                        </span>
                      )}
                    </div>
                    <div className="space-y-1 text-xs text-slate-500">
                      <p className="flex items-center gap-1.5">
                        <MapPin size={12} /> {slot.zone}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Truck size={12} /> {slot.vehicle}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <User size={12} /> {slot.seatsAvailable}/
                        {slot.totalSeats} seats
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-base font-bold text-safari-700">
                        ₹{slot.price}
                      </span>
                      {slot.seatsAvailable === 0 && (
                        <span className="text-xs font-semibold text-danger-500">
                          Sold Out
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              {selectedSlot && (
                <button
                  onClick={() => setStep(2)}
                  className="mt-4 px-6 py-2.5 bg-safari-600 text-white rounded-xl font-semibold text-sm hover:bg-safari-700 transition-colors shadow-md shadow-safari-200"
                >
                  Continue to Seat Selection →
                </button>
              )}
            </div>
          )}

          {/* Step 2: Seat Selection */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-800">
                Select Your Seats
              </h3>
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Seat Map */}
                <div className="bg-white rounded-xl border border-slate-200/60 p-6">
                  <div className="text-center mb-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Front (Driver)
                    </p>
                    <div className="w-20 h-8 mx-auto mt-2 rounded-t-2xl bg-slate-200 flex items-center justify-center">
                      <span className="text-[10px] text-slate-500 font-medium">
                        🚙 Driver
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 max-w-[200px] mx-auto">
                    {seatLayout.map((row, i) => (
                      <div key={i} className="flex gap-3 justify-center">
                        {row.map((seat) => (
                          <button
                            key={seat.id}
                            disabled={!seat.available}
                            onClick={() => handleSeatToggle(seat.id)}
                            className={`w-14 h-12 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                              selectedSeats.includes(seat.id)
                                ? "bg-safari-500 text-white shadow-md scale-105"
                                : seat.available
                                ? "bg-safari-50 text-safari-700 border-2 border-safari-200 hover:border-safari-400 hover:bg-safari-100"
                                : "bg-slate-100 text-slate-300 cursor-not-allowed"
                            }`}
                          >
                            {seat.id}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-6 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded bg-safari-50 border-2 border-safari-200" />
                      <span className="text-slate-500">Available</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded bg-safari-500" />
                      <span className="text-slate-500">Selected</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded bg-slate-100" />
                      <span className="text-slate-500">Taken</span>
                    </div>
                  </div>
                </div>

                {/* Booking Summary */}
                <div className="bg-white rounded-xl border border-slate-200/60 p-6">
                  <h4 className="text-sm font-bold text-slate-700 mb-4">
                    Booking Summary
                  </h4>
                  {selectedSlotData && (
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Safari Time</span>
                        <span className="font-medium text-slate-700">
                          {selectedSlotData.time}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Zone</span>
                        <span className="font-medium text-slate-700">
                          {selectedSlotData.zone}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Vehicle</span>
                        <span className="font-medium text-slate-700">
                          {selectedSlotData.vehicle}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Seats</span>
                        <span className="font-medium text-slate-700">
                          {selectedSeats.length > 0
                            ? selectedSeats.join(", ")
                            : "None selected"}
                        </span>
                      </div>
                      <hr className="border-slate-100" />
                      <div className="flex justify-between text-base font-bold">
                        <span className="text-slate-700">Total</span>
                        <span className="text-safari-700">
                          ₹
                          {selectedSlotData.price * (selectedSeats.length || 1)}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="flex gap-2 mt-6">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={selectedSeats.length === 0}
                      className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-safari-600 rounded-lg hover:bg-safari-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-safari-200"
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && selectedSlotData && (
            <div className="max-w-md mx-auto space-y-4">
              <h3 className="text-base font-bold text-slate-800">Payment</h3>
              <div className="bg-white rounded-xl border border-slate-200/60 p-6 space-y-4">
                <div className="p-4 rounded-lg bg-safari-50 border border-safari-100">
                  <p className="text-xs text-safari-600 font-medium mb-1">
                    Amount to Pay
                  </p>
                  <p className="text-3xl font-extrabold text-safari-700">
                    ₹{selectedSlotData.price * selectedSeats.length}
                  </p>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-slate-500 block mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-safari-400 focus:ring-2 focus:ring-safari-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 block mb-1">
                        Expiry
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-safari-400 focus:ring-2 focus:ring-safari-100"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 block mb-1">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-safari-400 focus:ring-2 focus:ring-safari-100"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setStep(2)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleBooking}
                    className="flex-1 py-2.5 text-sm font-bold text-white bg-safari-600 rounded-lg hover:bg-safari-700 transition-colors shadow-md shadow-safari-200"
                  >
                    Pay & Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && bookingComplete && selectedSlotData && (
            <div className="max-w-md mx-auto text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-safari-100 flex items-center justify-center">
                <Check size={40} className="text-safari-600" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-800">
                Booking Confirmed! 🎉
              </h3>
              <p className="text-sm text-slate-500">
                Your safari has been booked successfully.
              </p>
              <div className="bg-white rounded-xl border border-slate-200/60 p-5 text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Booking ID</span>
                  <span className="font-mono font-bold text-slate-700">
                    #SAF-2026-0322
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Time</span>
                  <span className="font-medium text-slate-700">
                    {selectedSlotData.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Zone</span>
                  <span className="font-medium text-slate-700">
                    {selectedSlotData.zone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Vehicle</span>
                  <span className="font-medium text-slate-700">
                    {selectedSlotData.vehicle}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Seats</span>
                  <span className="font-medium text-slate-700">
                    {selectedSeats.join(", ")}
                  </span>
                </div>
                <hr className="border-slate-100" />
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700">Total Paid</span>
                  <span className="text-safari-700">
                    ₹{selectedSlotData.price * selectedSeats.length}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
