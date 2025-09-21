import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './store';
import { Profile } from '../types/Profile';

export const selectProfiles = (state: RootState) => state.profiles.profiles;
export const selectLoading = (state: RootState) => state.profiles.loading;
export const selectError = (state: RootState) => state.profiles.error;

export const selectProfileById = createSelector(
  [selectProfiles, (_: RootState, profileId: number) => profileId],
  (profiles, profileId) => profiles.find((profile: Profile) => profile.id === profileId) || null
);
