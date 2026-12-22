"use client";

import { nav as navItems, site } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

export const nav = navItems;

export const useBookingBtn = () => useBooking().open;

export { site };
