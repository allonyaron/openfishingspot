import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type TripType = {
  id: string;
  name: string;
  duration: number;
  startime: number;
  species: string;
  price: number;
  date: Date;
  availability: boolean;
};
type TripInput = Omit<TripType, 'id'>;

type TripState = {
  nextId: number;
  trips: TripType[];
  addTrip: (trip: TripInput) => void;
  // removeTrip: (tripId: string) => void;
  // waterTrip: (tripId: string) => void;
};

export const usePlantStore = create(
  persist<TripState>(
    (set) => ({
      trips: [],
      nextId: 1,
      addTrip: (trip: TripInput) => {
        return set((state) => {
          return {
            ...state,
            nextId: state.nextId + 1,
            trips: [
              {
                id: String(state.nextId),
                ...trip,
              },
              ...state.trips,
            ],
          };
        });
      },

      removeTrip: (tripId: string) => {
        return set((state) => {
          return {
            ...state,
            plants: state.trips.filter((trip) => trip.id !== tripId),
          };
        });
      },
      // waterPlant: (plantId: string) => {
      //   return set((state) => {
      //     return {
      //       ...state,
      //       plants: state.plants.map((plant) => {
      //         if (plant.id === plantId) {
      //           return {
      //             ...plant,
      //             lastWateredAtTimestamp: Date.now(),
      //           };
      //         }
      //         return plant;
      //       }),
      //     };
      //   });
      // },
    }),
    {
      name: 'openspotfishing-trips-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
