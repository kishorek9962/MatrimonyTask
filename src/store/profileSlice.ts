import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Profile, SwipeAction } from '../types/Profile';
import { ProfileService } from '../services/profileService';

interface ProfileState {
  profiles: Profile[];
  loading: boolean;
  error: string | null;
  selectedProfile: Profile | null;
}

const initialState: ProfileState = {
  profiles: [],
  loading: false,
  error: null,
  selectedProfile: null,
};

export const fetchProfiles = createAsyncThunk(
  'profiles/fetchProfiles',
  async () => {
    const profiles = await ProfileService.getAllProfiles();
    return profiles;
  }
);


const profileSlice = createSlice({
  name: 'profiles',
  initialState,
  reducers: {
    swipeProfile: (state, action: PayloadAction<SwipeAction>) => {
    },
    setSelectedProfile: (state, action: PayloadAction<Profile | null>) => {
      state.selectedProfile = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfiles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfiles.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = action.payload;
      })
      .addCase(fetchProfiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch profiles';
      })
  },
});

export const { swipeProfile, setSelectedProfile } = profileSlice.actions;
export default profileSlice.reducer;
