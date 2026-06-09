import { useState, useCallback } from 'react';

export interface BookingState {
  currentStep: number;
  selectedService: string;
  basePrice: number;
  priorityPrice: number;
  selectedDate: string;
  selectedTime: string;
  priority: string;
}

export function useBooking() {
  const [state, setState] = useState<BookingState>({
    currentStep: 1,
    selectedService: '',
    basePrice: 0,
    priorityPrice: 0,
    selectedDate: '',
    selectedTime: '',
    priority: 'Standard',
  });

  const navigate = useCallback(
    (direction: number) => {
      const next = state.currentStep + direction;
      if (next < 1 || next > 4) {
        if (next > 4) return 'submit';
        return 'blocked';
      }
      setState((s) => ({ ...s, currentStep: next }));
      return 'ok';
    },
    [state.currentStep]
  );

  const selectService = useCallback((name: string, price: number) => {
    setState((s) => ({ ...s, selectedService: name, basePrice: price }));
  }, []);

  const selectDate = useCallback((date: string) => {
    setState((s) => ({ ...s, selectedDate: date }));
  }, []);

  const selectTime = useCallback((time: string) => {
    setState((s) => ({ ...s, selectedTime: time }));
  }, []);

  const setPriority = useCallback((level: string, price: number) => {
    setState((s) => ({ ...s, priority: level, priorityPrice: price }));
  }, []);

  const total = state.basePrice + state.priorityPrice;

  return { state, total, navigate, selectService, selectDate, selectTime, setPriority };
}
