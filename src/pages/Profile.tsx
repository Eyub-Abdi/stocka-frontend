import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import LocationMap from '../components/LocationMap'
import { authAPI, type BusinessHour } from '../api/auth'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [isEditingHours, setIsEditingHours] = useState(false)
  const [isEditingLocation, setIsEditingLocation] = useState(false)
  const [editedHours, setEditedHours] = useState<BusinessHour[]>([])
  const [location, setLocation] = useState<{ latitude: number | null; longitude: number | null; business_location: string | null }>({
    latitude: null,
    longitude: null,
    business_location: null
  })
  const queryClient = useQueryClient()

  // Fetch wholesaler profile data
  const {
    data: profile,
    isLoading,
    error
  } = useQuery({
    queryKey: ['wholesalerProfile'],
    queryFn: authAPI.getWholesalerProfile,
    retry: false
  })

  // Mutation for updating business hours
  const updateHoursMutation = useMutation({
    mutationFn: authAPI.updateBusinessHours,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wholesalerProfile'] })
      toast.success('Business hours updated successfully')
      setIsEditingHours(false)
    },
    onError: (error: any) => {
      // Parse server error response
      const errorData = error?.response?.data

      if (errorData?.errors?.business_hours) {
        const businessHoursErrors = errorData.errors.business_hours
        const errorMessages: string[] = []

        businessHoursErrors.forEach((dayError: any, index: number) => {
          if (dayError?.non_field_errors) {
            const dayName = getDayName(index)
            errorMessages.push(`${dayName}: ${dayError.non_field_errors.join(', ')}`)
          }
        })

        if (errorMessages.length > 0) {
          toast.error(errorMessages[0])
        } else {
          toast.error(errorData.message || 'Failed to update business hours')
        }
      } else {
        toast.error('Failed to update business hours')
      }
    }
  })

  // Mutation for updating location
  const updateLocationMutation = useMutation({
    mutationFn: authAPI.updateLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wholesalerProfile'] })
      toast.success('Location updated successfully')
      setIsEditingLocation(false)
    },
    onError: () => {
      toast.error('Failed to update location')
    }
  })

  // Handle business hours edit toggle
  const handleHoursEditToggle = () => {
    if (!isEditingHours) {
      // Initialize hours - ensure all 7 days exist
      const existingHours = profile?.business_hours || []
      const allDays: BusinessHour[] = []

      for (let day = 0; day < 7; day++) {
        const existing = existingHours.find(h => h.day_of_week === day)
        if (existing) {
          allDays.push({ ...existing })
        } else {
          // Create default entry for missing day
          allDays.push({
            day_of_week: day,
            is_open: false,
            open_time: null,
            close_time: null
          })
        }
      }

      setEditedHours(allDays)
      setIsEditingHours(true)
    } else if (isEditingHours) {
      // Save changes - convert time format to HH:MM and remove undefined fields
      const hoursToSave = editedHours.map(hour => {
        const entry: any = {
          day_of_week: hour.day_of_week,
          is_open: hour.is_open
        }

        // Only include time fields if day is open AND has valid times
        if (hour.is_open) {
          if (hour.open_time && hour.close_time) {
            entry.open_time = hour.open_time.substring(0, 5)
            entry.close_time = hour.close_time.substring(0, 5)
          } else {
            // If marked as open but no times set, provide defaults
            entry.open_time = '08:00'
            entry.close_time = '18:00'
          }
        }

        return entry
      })

      console.log('Sending business hours:', JSON.stringify({ business_hours: hoursToSave }, null, 2))
      updateHoursMutation.mutate(hoursToSave as BusinessHour[])
    }
  }

  // Cancel editing hours
  const handleCancelHoursEdit = () => {
    setIsEditingHours(false)
    setEditedHours([])
  }

  // Handle location edit toggle
  const handleLocationEditToggle = () => {
    if (!isEditingLocation) {
      setIsEditingLocation(true)
    } else if (isEditingLocation && location.latitude && location.longitude) {
      // Save location changes - send lat/long with 6 decimal places and business_location
      updateLocationMutation.mutate({
        latitude: location.latitude.toFixed(6),
        longitude: location.longitude.toFixed(6),
        business_location: location.business_location || ''
      })
    }
  }

  // Cancel editing location
  const handleCancelLocationEdit = () => {
    setIsEditingLocation(false)
    setLocation({ latitude: null, longitude: null, business_location: null })
  }

  // Handle profile edit toggle
  const handleEditToggle = () => {
    setIsEditing(!isEditing)
  }

  const handleLocationChange = (lat: number, lng: number, businessLocation?: string) => {
    setLocation({ latitude: lat, longitude: lng, business_location: businessLocation || null })
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          <div className="animate-pulse">
            {/* Header Skeleton */}
            <div className="mb-8">
              <div className="h-8 bg-secondary-200 rounded w-48 mb-2"></div>
              <div className="h-4 bg-secondary-200 rounded w-64"></div>
            </div>

            {/* Profile Header Skeleton */}
            <div className="card mb-6">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-secondary-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-6 bg-secondary-200 rounded w-48 mb-2"></div>
                  <div className="h-4 bg-secondary-200 rounded w-32 mb-4"></div>
                  <div className="flex gap-4">
                    <div className="h-4 bg-secondary-200 rounded w-24"></div>
                    <div className="h-4 bg-secondary-200 rounded w-24"></div>
                  </div>
                </div>
                <div className="h-10 bg-secondary-200 rounded w-32"></div>
              </div>
            </div>

            {/* Stats Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="card">
                  <div className="h-4 bg-secondary-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-secondary-200 rounded w-16 mb-1"></div>
                  <div className="h-3 bg-secondary-200 rounded w-32"></div>
                </div>
              ))}
            </div>

            {/* Content Cards Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2].map(i => (
                <div key={i} className="card">
                  <div className="h-5 bg-secondary-200 rounded w-40 mb-4"></div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map(j => (
                      <div key={j} className="flex justify-between">
                        <div className="h-4 bg-secondary-200 rounded w-32"></div>
                        <div className="h-4 bg-secondary-200 rounded w-40"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Skeleton */}
            <div className="card mt-6">
              <div className="h-5 bg-secondary-200 rounded w-48 mb-4"></div>
              <div className="h-96 bg-secondary-200 rounded"></div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="p-8 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-secondary-900 font-semibold mb-2">Failed to load profile</p>
            <p className="text-secondary-600">Please try again later</p>
            <p className="text-xs text-secondary-500 mt-1">{(error as Error).message}</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!profile) {
    return (
      <DashboardLayout>
        <div className="p-8 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-secondary-900 font-semibold mb-2">No profile data</p>
            <p className="text-secondary-600">We couldn't find your wholesaler profile.</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  // Safe user fallback so we never read properties from undefined
  const user = profile.user || {
    id: 0,
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    user_type: '',
    is_verified: false,
    created_at: ''
  }

  // Helper functions (only called after profile is confirmed to exist)
  const formatDate = (dateString?: string) => {
    if (!dateString) return '-'
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(date)
  }

  const getUserInitials = () => {
    if (user.first_name && user.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase()
    }

    if (user.username) {
      return user.username.substring(0, 2).toUpperCase()
    }

    return 'US'
  }

  const getDayName = (dayOfWeek: number) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return days[dayOfWeek] || 'Unknown'
  }

  const formatTime = (time: string | null) => {
    if (!time) return '-'
    // Convert 24h format (08:00:00) to 12h format (8:00 AM)
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  const handleHourChange = (dayOfWeek: number, field: keyof BusinessHour, value: any) => {
    setEditedHours(prev => prev.map(hour => (hour.day_of_week === dayOfWeek ? { ...hour, [field]: value } : hour)))
  }

  const displayHours = isEditingHours ? editedHours : profile?.business_hours || []

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title="Profile" description="Manage your business information">
          <button onClick={handleEditToggle} className="btn-primary focus:outline-none">
            {isEditing ? (
              <>
                <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Save Changes
              </>
            ) : (
              <>
                <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Profile
              </>
            )}
          </button>
        </Header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="flex flex-col items-center">
                {/* Avatar */}
                <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center shadow-lg mb-4">
                  <span className="text-white font-bold text-4xl">{getUserInitials()}</span>
                </div>

                {/* Name & Username */}
                <h2 className="text-2xl font-bold text-secondary-900 mb-1">
                  {user.first_name} {user.last_name}
                </h2>
                <p className="text-secondary-600 mb-2">@{user.username}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">{user.user_type}</span>
                  {user.is_verified && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>

                {/* Stats */}
                <div className="w-full grid grid-cols-2 gap-4 pt-4 border-t border-secondary-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{profile.total_orders}</p>
                    <p className="text-xs text-secondary-600">Total Orders</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <p className="text-2xl font-bold text-secondary-900">{profile.rating}</p>
                    </div>
                    <p className="text-xs text-secondary-600">Rating</p>
                  </div>
                </div>

                {/* Member Since */}
                <div className="w-full pt-4 mt-4 border-t border-secondary-200 text-center">
                  <p className="text-xs text-secondary-500">Member since</p>
                  <p className="text-sm font-semibold text-secondary-700">{formatDate(user.created_at)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Personal Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-secondary-500 font-medium">First Name</label>
                  {isEditing ? <input type="text" defaultValue={user.first_name} className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{user.first_name}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Last Name</label>
                  {isEditing ? <input type="text" defaultValue={user.last_name} className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{user.last_name}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Email Address</label>
                  {isEditing ? <input type="email" defaultValue={user.email} className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{user.email}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Phone Number</label>
                  {isEditing ? <input type="tel" defaultValue={user.phone_number} className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{user.phone_number}</p>}
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Business Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-secondary-500 font-medium">Business Name</label>
                  {isEditing ? <input type="text" defaultValue={profile.business_name} placeholder="Enter business name" className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{profile.business_name || 'Not provided'}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Business Location</label>
                  {isEditing ? <input type="text" defaultValue={profile.business_location} placeholder="Enter location" className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{profile.business_location || 'Not provided'}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs text-secondary-500 font-medium">Business Address</label>
                  {isEditing ? <input type="text" defaultValue={profile.business_address} placeholder="Enter full address" className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{profile.business_address || 'Not provided'}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Business Registration</label>
                  {isEditing ? <input type="text" defaultValue={profile.business_registration} placeholder="Registration number" className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{profile.business_registration || 'Not provided'}</p>}
                </div>

                <div>
                  <label className="text-xs text-secondary-500 font-medium">Tax ID</label>
                  {isEditing ? <input type="text" defaultValue={profile.tax_id} placeholder="Tax identification" className="input mt-1" /> : <p className="text-sm font-semibold text-secondary-900 mt-1">{profile.tax_id || 'Not provided'}</p>}
                </div>
              </div>

              {!profile.is_verified && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-yellow-800">Business Not Verified</p>
                    <p className="text-xs text-yellow-700 mt-1">Complete your business information to get verified and access more features.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Business Hours */}
            <div className="card mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-secondary-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Business Hours
                </h3>

                <div className="flex items-center gap-2">
                  {isEditingHours ? (
                    <>
                      <button onClick={handleCancelHoursEdit} className="text-sm text-secondary-600 hover:text-secondary-900 px-3 py-1 rounded-lg hover:bg-secondary-100 transition-colors focus:outline-none" disabled={updateHoursMutation.isPending}>
                        Cancel
                      </button>
                      <button onClick={handleHoursEditToggle} className="text-sm bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded-lg transition-colors focus:outline-none flex items-center gap-1.5 disabled:opacity-50" disabled={updateHoursMutation.isPending}>
                        {updateHoursMutation.isPending ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Saving...
                          </>
                        ) : (
                          'Save'
                        )}
                      </button>
                    </>
                  ) : (
                    <button onClick={handleHoursEditToggle} className="text-sm text-primary-600 hover:text-primary-700 px-3 py-1 rounded-lg hover:bg-primary-50 transition-colors focus:outline-none flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                {displayHours && displayHours.length > 0 ? (
                  displayHours.map(hour => (
                    <div key={hour.day_of_week} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary-50 transition-colors">
                      <span className="text-sm font-medium text-secondary-700 w-24">{getDayName(hour.day_of_week)}</span>

                      {isEditingHours ? (
                        <div className="flex items-center gap-3">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={hour.is_open} onChange={e => handleHourChange(hour.day_of_week, 'is_open', e.target.checked)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>

                          {hour.is_open && (
                            <div className="flex items-center gap-2">
                              <input type="time" value={hour.open_time?.substring(0, 5) || '08:00'} onChange={e => handleHourChange(hour.day_of_week, 'open_time', e.target.value)} className="input text-sm py-1 px-2 w-28" />
                              <span className="text-secondary-500">-</span>
                              <input type="time" value={hour.close_time?.substring(0, 5) || '18:00'} onChange={e => handleHourChange(hour.day_of_week, 'close_time', e.target.value)} className="input text-sm py-1 px-2 w-28" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          {hour.is_open ? (
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-secondary-900 font-semibold">
                                {formatTime(hour.open_time)} - {formatTime(hour.close_time)}
                              </span>
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">Open</span>
                            </div>
                          ) : (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">Closed</span>
                          )}
                        </>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-secondary-500 text-center py-4">No business hours configured</p>
                )}
              </div>
            </div>

            {/* Location Map */}
            <div className="card mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-secondary-900 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Business Location
                </h3>

                <div className="flex items-center gap-2">
                  {isEditingLocation ? (
                    <>
                      <button onClick={handleCancelLocationEdit} className="text-sm text-secondary-600 hover:text-secondary-900 px-3 py-1 rounded-lg hover:bg-secondary-100 transition-colors focus:outline-none" disabled={updateLocationMutation.isPending}>
                        Cancel
                      </button>
                      <button onClick={handleLocationEditToggle} className="text-sm bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded-lg transition-colors focus:outline-none flex items-center gap-1.5 disabled:opacity-50" disabled={updateLocationMutation.isPending || !location.latitude || !location.longitude}>
                        {updateLocationMutation.isPending ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Saving...
                          </>
                        ) : (
                          'Save'
                        )}
                      </button>
                    </>
                  ) : (
                    <button onClick={handleLocationEditToggle} className="text-sm text-primary-600 hover:text-primary-700 px-3 py-1 rounded-lg hover:bg-primary-50 transition-colors focus:outline-none flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                  )}
                </div>
              </div>

              <LocationMap latitude={location.latitude ?? (profile.latitude ? parseFloat(profile.latitude) : null)} longitude={location.longitude ?? (profile.longitude ? parseFloat(profile.longitude) : null)} onLocationChange={handleLocationChange} isEditing={isEditingLocation} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Profile
