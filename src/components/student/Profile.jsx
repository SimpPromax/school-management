/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  User, Mail, Phone, MapPin, Users, Heart, Car, Award,
  Edit, Save, ChevronRight, ChevronLeft, Upload,
  CheckCircle, AlertCircle, X, Camera, Plus, Trash2,
  FileText, Calendar, GraduationCap, Home, Shield, Globe,
  Download, Lock, Bell, FileCheck, Star, Map, Briefcase,
  BookOpen, Activity, ClipboardCheck, Thermometer, Pill,
  Bus, Clock, Trophy, Medal, School, Cake, Droplets,
  Globe as GlobeIcon, Cross, Stethoscope, Navigation,
  Book, Music, Palette, Code, Target,
  Dumbbell, Microscope, Languages, Video, ArrowLeft,
  Loader2, AlertTriangle, RefreshCw, Filter, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';

const motionObject = motion;

// ================== MOBILE-OPTIMIZED LOADING VIEW ==================
const LoadingView = ({ user }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-gray-50 to-blue-50 p-4 sm:p-6">
    <div className="text-center space-y-4 sm:space-y-6 max-w-sm w-full">
      <div className="relative">
        <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full bg-linear-to-r from-blue-100 to-indigo-100 flex items-center justify-center mx-auto">
          <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-blue-600 animate-spin" />
        </div>
        <div className="absolute inset-0 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
      </div>
      <div className="space-y-2 sm:space-y-3">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Checking Profile Status</h1>
        <p className="text-xs sm:text-sm text-gray-600 wrap-break-word">Looking up student profile for: {user?.email}</p>
        <p className="text-[10px] sm:text-xs text-gray-500">Please wait...</p>
        <div className="w-48 sm:w-56 md:w-64 h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-linear-to-r from-blue-500 to-blue-600 animate-pulse"></div>
        </div>
      </div>
      <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 rounded-lg max-w-xs mx-auto">
        <p className="text-[10px] sm:text-xs text-blue-700 font-medium">What's happening:</p>
        <ul className="text-[8px] sm:text-[10px] text-blue-600 mt-2 space-y-1">
          <li className="flex items-center gap-1 sm:gap-2">
            <CheckCircle className="w-2 h-2 sm:w-3 sm:h-3 shrink-0" />
            <span className="truncate">Checking authentication...</span>
          </li>
          <li className="flex items-center gap-1 sm:gap-2">
            <CheckCircle className="w-2 h-2 sm:w-3 sm:h-3 shrink-0" />
            <span className="truncate">Verifying user role...</span>
          </li>
          <li className="flex items-center gap-1 sm:gap-2">
            <Loader2 className="w-2 h-2 sm:w-3 sm:h-3 animate-spin shrink-0" />
            <span className="truncate">Fetching student profile...</span>
          </li>
          <li className="flex items-center gap-1 sm:gap-2">
            <Loader2 className="w-2 h-2 sm:w-3 sm:h-3 animate-spin shrink-0" />
            <span className="truncate">Determining next steps...</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

// ================== MOBILE-OPTIMIZED ERROR VIEW ==================
const ErrorView = ({ error, onRetry, onGoBack }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-gray-50 to-blue-50 p-4 sm:p-6">
    <div className="text-center space-y-4 sm:space-y-6 max-w-sm w-full">
      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-linear-to-br from-red-100 to-pink-100 flex items-center justify-center mx-auto">
        <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-red-500" />
      </div>
      <div className="space-y-2 sm:space-y-3">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Unable to Load Profile</h1>
        <p className="text-xs sm:text-sm text-gray-600 wrap-break-word">{error}</p>
      </div>
      <div className="space-y-2 sm:space-y-3">
        <button
          onClick={onRetry}
          className="flex items-center justify-center gap-1 sm:gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-colors w-full text-xs sm:text-sm"
        >
          <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
          Try Again
        </button>
        <button
          onClick={onGoBack}
          className="inline-flex items-center justify-center gap-1 sm:gap-2 text-blue-600 hover:text-blue-800 font-medium w-full text-xs sm:text-sm"
        >
          <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          Go Back to Dashboard
        </button>
      </div>
    </div>
  </div>
);

// ================== MOBILE-OPTIMIZED FAMILY MEMBER CARD ==================
const FamilyMemberCard = ({ member, onRemove }) => (
  <div className={`p-3 sm:p-4 rounded-lg border ${
    member.isPrimaryContact
      ? 'bg-linear-to-br from-blue-50 to-indigo-50 border-blue-200'
      : 'bg-gray-50 border-gray-200'
  }`}>
    <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-1">
          <p className="font-semibold text-sm sm:text-base truncate">{member.fullName}</p>
          <span className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-purple-100 text-purple-800 rounded-full whitespace-nowrap">
            {member.relation}
          </span>
          {member.isPrimaryContact && (
            <span className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full whitespace-nowrap">
              Primary
            </span>
          )}
          {member.isEmergencyContact && (
            <span className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full whitespace-nowrap">
              Emergency
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 flex items-center gap-1 sm:gap-2">
          <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">{member.occupation || 'Not specified'}</span>
        </p>
        <div className="flex flex-wrap gap-2 sm:gap-3 mt-2">
          <p className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1">
            <Phone className="w-3 h-3 shrink-0" />
            <span className="truncate">{member.phone || 'Not specified'}</span>
          </p>
          {member.email && (
            <p className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1">
              <Mail className="w-3 h-3 shrink-0" />
              <span className="truncate">{member.email}</span>
            </p>
          )}
        </div>
      </div>
      <button
        onClick={() => onRemove(member.id)}
        className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors self-end xs:self-start shrink-0"
        aria-label="Remove family member"
      >
        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
    </div>
  </div>
);

// ================== MOBILE-OPTIMIZED ALLERGY CARD ==================
const AllergyCard = ({ allergy, onRemove, getSeverityColor }) => (
  <div className="p-3 sm:p-4 bg-red-50 rounded-lg border border-red-200">
    <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 sm:gap-2 mb-1">
          <Cross className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0" />
          <span className="font-medium text-sm sm:text-base truncate">{allergy.name}</span>
        </div>
        <span className={`inline-block px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[10px] font-medium rounded-full ${getSeverityColor(allergy.severity)}`}>
          {allergy.severity}
        </span>
        {allergy.notes && (
          <p className="text-xs sm:text-sm text-gray-600 mt-2 wrap-break-word">{allergy.notes}</p>
        )}
      </div>
      <button
        onClick={() => onRemove(allergy.id)}
        className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors self-end xs:self-start shrink-0"
        aria-label="Remove allergy"
      >
        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
    </div>
  </div>
);

// ================== MOBILE-OPTIMIZED ACHIEVEMENT CARD ==================
const AchievementCard = ({ achievement, onRemove, getAchievementTypeColor }) => (
  <div className="p-3 sm:p-4 bg-linear-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all">
    <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2 mb-2 sm:mb-3">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 sm:gap-2 mb-1">
          <Medal className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
          <span className={`text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full ${getAchievementTypeColor(achievement.type)}`}>
            {achievement.type}
          </span>
        </div>
        <p className="font-semibold text-sm sm:text-base mt-1 truncate">{achievement.title}</p>
      </div>
      <span className="text-[8px] sm:text-[10px] bg-gray-100 text-gray-800 px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap">
        {achievement.year}
      </span>
    </div>
    <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 wrap-break-word">{achievement.description}</p>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-blue-50 text-blue-700 rounded">
        {achievement.level} Level
      </span>
      {achievement.award && (
        <span className="text-[8px] sm:text-[10px] font-medium text-amber-600 truncate">{achievement.award}</span>
      )}
      <button
        onClick={() => onRemove(achievement.id)}
        className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors ml-auto"
        aria-label="Remove achievement"
      >
        <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
      </button>
    </div>
  </div>
);

// ================== MOBILE-OPTIMIZED TRANSPORT DETAILS ==================
const TransportDetails = ({ profile }) => {
  if (!profile.transportMode) {
    return (
      <div className="p-6 sm:p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <Car className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-gray-400 mx-auto mb-2 sm:mb-3" />
        <p className="text-xs sm:text-sm text-gray-600">No transport details recorded</p>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 bg-linear-to-br from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
        <Bus className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold text-sm sm:text-base truncate">
            {profile.transportMode === 'SCHOOL_BUS' ? 'School Bus' : 
             profile.transportMode === 'PRIVATE_VEHICLE' ? 'Private Vehicle' :
             profile.transportMode === 'PUBLIC_TRANSPORT' ? 'Public Transport' :
             profile.transportMode === 'WALKING' ? 'Walking' : 'Other'} 
            {profile.busRoute ? ` - ${profile.busRoute}` : ''}
          </p>
          {profile.busNumber && (
            <p className="text-xs sm:text-sm text-gray-600 truncate">Bus No: {profile.busNumber}</p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
        <div className="space-y-2 sm:space-y-3">
          {profile.busStop && (
            <div className="flex items-start gap-2">
              <Navigation className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-gray-500">Bus Stop</p>
                <p className="text-xs sm:text-sm font-medium truncate">{profile.busStop}</p>
              </div>
            </div>
          )}
          {profile.driverName && (
            <div className="flex items-start gap-2">
              <User className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-gray-500">Driver</p>
                <p className="text-xs sm:text-sm font-medium truncate">{profile.driverName}</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          {profile.pickupTime && (
            <div className="flex items-start gap-2">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-gray-500">Pickup</p>
                <p className="text-xs sm:text-sm font-medium">{profile.pickupTime}</p>
              </div>
            </div>
          )}
          {profile.dropTime && (
            <div className="flex items-start gap-2">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-gray-500">Drop</p>
                <p className="text-xs sm:text-sm font-medium">{profile.dropTime}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {profile.driverContact && (
        <div className="mt-3 sm:mt-4 pt-3 border-t border-emerald-200">
          <p className="text-[10px] sm:text-xs text-gray-500">Driver Contact</p>
          <p className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Phone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">{profile.driverContact}</span>
          </p>
        </div>
      )}
    </div>
  );
};

// ================== VIEW 3: CREATE/EDIT PROFILE VIEW (MOBILE OPTIMIZED) ==================
const CreateEditProfileView = ({
  profile,
  isNewProfile,
  currentStep,
  steps,
  newFamilyMember,
  newAllergy,
  newAchievement,
  newClub,
  newHobby,
  saving,
  user,
  onInputChange,
  onNextStep,
  onPrevStep,
  onSave,
  onCancel,
  onAddFamilyMember,
  onRemoveFamilyMember,
  onUpdateNewFamilyMember,
  onAddAllergy,
  onRemoveAllergy,
  onUpdateNewAllergy,
  onAddAchievement,
  onRemoveAchievement,
  onUpdateNewAchievement,
  onAddClub,
  onRemoveClub,
  onAddHobby,
  onRemoveHobby,
  onUpdateNewClub,
  onUpdateNewHobby,
  onProfilePictureUpload,
  formatDate,
  renderStepContent,
  getSeverityColor,
  getAchievementTypeColor,
  getHobbyIcon
}) => (
  <div className="min-h-screen bg-linear-to-b from-gray-50 to-white p-3 sm:p-4 md:p-5 lg:p-6">
    {/* Header */}
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-4 sm:mb-5">
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 truncate">
            {isNewProfile ? 'Create Student Profile' : 'Update Your Profile'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">
            {isNewProfile 
              ? 'Complete all required fields' 
              : 'Edit your profile information'
            }
          </p>
        </div>
        {!isNewProfile && (
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg self-end xs:self-center shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}
      </div>

      {/* Progress Steps */}
      <div className="relative mb-6 sm:mb-8">
        <div className="absolute top-3 sm:top-4 left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
        <div
          className="absolute top-3 sm:top-4 left-0 h-0.5 bg-linear-to-br from-blue-500 to-blue-600 transition-all duration-500 z-0"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        ></div>
        <div className="flex justify-between gap-2 sm:gap-3 md:gap-4 relative z-10">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center flex-1">
              <div className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all ${
                currentStep >= step.id
                  ? 'bg-linear-to-br from-blue-600 to-blue-700 text-white shadow-lg border-2 border-white'
                  : 'bg-white border-2 border-gray-300 text-gray-400'
              }`}>
                <step.icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </div>
              <div className="mt-1 sm:mt-2 text-center">
                <p className={`text-[8px] sm:text-[10px] font-medium whitespace-nowrap ${
                  currentStep >= step.id ? 'text-blue-700' : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
                <p className="text-[6px] sm:text-[8px] text-gray-400 hidden xs:block">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    
    {/* Step Content */}
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-4 sm:p-5 md:p-6">
        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>
      </div>
      
      {/* Navigation Footer */}
      <div className="p-4 sm:p-5 md:p-6 border-t border-gray-100 bg-gray-50">
        <div className="flex justify-between items-center">
          <button
            onClick={onPrevStep}
            disabled={currentStep === 1}
            className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all text-xs sm:text-sm ${
              currentStep === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-white hover:shadow-sm border border-gray-300'
            }`}
          >
            <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            Previous
          </button>
          
          <div>
            {currentStep < steps.length ? (
              <button
                onClick={onNextStep}
                className="flex items-center gap-1 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-linear-to-br from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl text-xs sm:text-sm"
              >
                Next
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            ) : (
              <button
                onClick={onSave}
                disabled={saving}
                className={`flex items-center gap-1 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 ${
                  saving
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-linear-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700'
                } text-white rounded-xl transition-all shadow-lg hover:shadow-xl text-xs sm:text-sm`}
              >
                {saving ? (
                  <>
                    <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {isNewProfile ? 'Creating...' : 'Saving...'}
                  </>
                ) : (
                  <>
                    <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                    {isNewProfile ? 'Create Profile' : 'Submit'}
                  </>
                )}
              </button>
            )}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3 sm:mt-4">
          <div className="flex justify-between text-[10px] sm:text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{Math.round((currentStep / steps.length) * 100)}%</span>
          </div>
          <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-br from-blue-500 to-blue-600 transition-all duration-500"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-[8px] sm:text-xs text-gray-500 mt-2">
            Step {currentStep} of {steps.length}: {steps[currentStep - 1]?.title}
          </p>
        </div>
      </div>
    </div>
    
    {isNewProfile && (
      <div className="mt-4 sm:mt-5 md:mt-6 text-center">
        <button
          onClick={onCancel}
          className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 font-medium"
        >
          Cancel and return to dashboard
        </button>
      </div>
    )}
    
    {/* Tips Section */}
    <div className="mt-4 sm:mt-5 md:mt-6 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-blue-200">
      <h3 className="font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
        Tips for Completing Your Profile
      </h3>
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
        <div className="p-2 sm:p-3 bg-white/50 rounded-lg">
          <p className="font-medium text-[10px] sm:text-xs">✅ Be Accurate</p>
          <p className="text-[8px] sm:text-[10px] text-gray-600 mt-1">Enter information as per official documents</p>
        </div>
        <div className="p-2 sm:p-3 bg-white/50 rounded-lg">
          <p className="font-medium text-[10px] sm:text-xs">📱 Update Contacts</p>
          <p className="text-[8px] sm:text-[10px] text-gray-600 mt-1">Keep emergency contact numbers current</p>
        </div>
        <div className="p-2 sm:p-3 bg-white/50 rounded-lg xs:col-span-2 md:col-span-1">
          <p className="font-medium text-[10px] sm:text-xs">🩺 Medical Details</p>
          <p className="text-[8px] sm:text-[10px] text-gray-600 mt-1">Important for school nurse and emergencies</p>
        </div>
      </div>
    </div>
  </div>
);

// ================== VIEW 4: VIEW PROFILE (READ-ONLY) MOBILE OPTIMIZED ==================
const ViewProfileView = ({
  profile,
  user,
  formatDate,
  calculateAge,
  getSeverityColor,
  getAchievementTypeColor,
  getHobbyIcon,
  onEditProfile,
  onGoBack
}) => {
  return (
    <div className="p-3 sm:p-4 md:p-5 lg:p-6 space-y-4 sm:space-y-5 md:space-y-6">
      {/* Back Button */}
      <div className="mb-2 sm:mb-3">
        <button
          onClick={onGoBack}
          className="inline-flex items-center gap-1 sm:gap-2 text-blue-600 hover:text-blue-800 font-medium text-xs sm:text-sm"
        >
          <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          Back to Dashboard
        </button>
      </div>
      
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-start gap-3 sm:gap-4 w-full">
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-linear-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                {profile.profilePicture ? (
                  <img
                    src={profile.profilePicture}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-400" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 bg-emerald-500 rounded-full flex items-center justify-center border-3 border-white shadow-lg">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
            </div>
            
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 truncate">
                  {profile.fullName}
                </h1>
                <span className="px-1.5 sm:px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
                  {profile.grade}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 sm:gap-2">
                <School className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">ID: <span className="font-mono font-semibold">{profile.studentId}</span></span>
              </p>
              
              <div className="grid grid-cols-2 gap-2 mt-2 sm:mt-3">
                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-600">
                  <Cake className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">{calculateAge(profile.dateOfBirth)} yrs</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-600">
                  <Droplets className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">{profile.bloodGroup || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
          
          <button
            onClick={onEditProfile}
            className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-linear-to-br from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl text-xs sm:text-sm w-full sm:w-auto"
          >
            <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
            Edit Profile
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-5 pt-4 border-t border-blue-200">
          <div className="text-center">
            <p className="text-[8px] sm:text-[10px] text-gray-500">Class Teacher</p>
            <p className="text-xs sm:text-sm font-semibold truncate">{profile.classTeacher || 'Not assigned'}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] sm:text-[10px] text-gray-500">House</p>
            <p className="text-xs sm:text-sm font-semibold text-blue-600 truncate">{profile.house || 'Not assigned'}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] sm:text-[10px] text-gray-500">Roll No</p>
            <p className="text-xs sm:text-sm font-semibold truncate">{profile.rollNumber || 'Not assigned'}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] sm:text-[10px] text-gray-500">Admission</p>
            <p className="text-xs sm:text-sm font-semibold truncate">{formatDate(profile.admissionDate) || 'N/A'}</p>
          </div>
        </div>
      </motion.div>

      {/* Contact & Family */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-base sm:text-lg font-semibold flex items-center gap-1 sm:gap-2">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
              Contact
            </h2>
            <span className="text-[8px] sm:text-[10px] bg-emerald-100 text-emerald-800 px-1.5 sm:px-2 py-0.5 rounded-full">
              Verified
            </span>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-blue-50 rounded-lg">
              <Home className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-xs sm:text-sm">Residential Address</p>
                <p className="text-[10px] sm:text-xs text-gray-600 wrap-break-word">{profile.address || 'Not specified'}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3">
              <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium text-xs sm:text-sm">Phone</p>
                  <p className="text-[10px] sm:text-xs text-gray-600 truncate">{profile.phone || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium text-xs sm:text-sm">Email</p>
                  <p className="text-[10px] sm:text-xs text-gray-600 truncate">{profile.email || 'Not specified'}</p>
                </div>
              </div>
            </div>
            
            <div className="p-2 sm:p-3 bg-linear-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-200">
              <div className="flex items-center gap-1 sm:gap-2 mb-2">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                <p className="font-medium text-xs sm:text-sm">Emergency Contact</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold truncate">
                  {profile.emergencyContactName || 'Not specified'} 
                  {profile.emergencyRelation && <span className="text-gray-600"> ({profile.emergencyRelation})</span>}
                </p>
                <p className="text-[10px] sm:text-xs text-gray-600 flex items-center gap-1">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">{profile.emergencyContactPhone || 'Not specified'}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-base sm:text-lg font-semibold flex items-center gap-1 sm:gap-2">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
              Family
            </h2>
            <span className="text-[8px] sm:text-[10px] bg-blue-100 text-blue-800 px-1.5 sm:px-2 py-0.5 rounded-full">
              {profile.familyMembers?.length || 0} members
            </span>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {!profile.familyMembers || profile.familyMembers.length === 0 ? (
              <div className="p-6 sm:p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-xs sm:text-sm text-gray-600">No family members added</p>
              </div>
            ) : (
              profile.familyMembers.map((member) => (
                <FamilyMemberCard
                  key={member.id}
                  member={member}
                  onRemove={() => {}}
                />
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Medical & Transport */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-base sm:text-lg font-semibold flex items-center gap-1 sm:gap-2">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
              Medical
            </h2>
            <div className="flex items-center gap-1 sm:gap-2">
              <Stethoscope className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
              <span className="text-[8px] sm:text-[10px] text-gray-500">
                Last: {formatDate(profile.lastMedicalCheckup) || 'Not recorded'}
              </span>
            </div>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Thermometer className="w-3 h-3 sm:w-4 sm:h-4" />
                Allergies
              </h3>
              <div className="space-y-2">
                {!profile.allergies || profile.allergies.length === 0 ? (
                  <p className="text-[10px] sm:text-xs text-gray-600 p-2">No allergies recorded</p>
                ) : (
                  profile.allergies.map((allergy) => (
                    <AllergyCard
                      key={allergy.id}
                      allergy={allergy}
                      onRemove={() => {}}
                      getSeverityColor={getSeverityColor}
                    />
                  ))
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 p-2 sm:p-3 bg-gray-50 rounded-lg">
              <div className="text-center">
                <p className="text-[8px] sm:text-[10px] text-gray-500">Height</p>
                <p className="text-xs sm:text-sm font-semibold truncate">{profile.height || 'N/A'}</p>
              </div>
              <div className="text-center">
                <p className="text-[8px] sm:text-[10px] text-gray-500">Weight</p>
                <p className="text-xs sm:text-sm font-semibold truncate">{profile.weight || 'N/A'}</p>
              </div>
              <div className="text-center">
                <p className="text-[8px] sm:text-[10px] text-gray-500">BP</p>
                <p className="text-xs sm:text-sm font-semibold truncate">{profile.bloodPressure || 'N/A'}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-base sm:text-lg font-semibold flex items-center gap-1 sm:gap-2">
              <Car className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
              Transport
            </h2>
            <span className={`text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full ${
              profile.transportFeeStatus === 'PAID'
                ? 'bg-emerald-100 text-emerald-800'
                : profile.transportFeeStatus === 'PENDING'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {profile.transportFeeStatus}
            </span>
          </div>
          
          <TransportDetails profile={profile} />
          
          {profile.transportFee > 0 && (
            <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-amber-50 rounded-lg">
              <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-2">
                <div>
                  <p className="font-medium text-xs sm:text-sm">Transport Fee</p>
                  <p className="text-sm sm:text-base md:text-lg font-bold text-gray-900">
                    ₹{profile.transportFee.toLocaleString()}
                  </p>
                </div>
                <div className={`px-2 sm:px-3 py-1 rounded-full text-[8px] sm:text-[10px] ${
                  profile.transportFeeStatus === 'PAID'
                    ? 'bg-emerald-100 text-emerald-800'
                    : profile.transportFeeStatus === 'PENDING'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {profile.transportFeeStatus}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
      >
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <h2 className="text-base sm:text-lg font-semibold flex items-center gap-1 sm:gap-2">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
            Achievements
          </h2>
          <span className="text-[8px] sm:text-[10px] bg-purple-100 text-purple-800 px-1.5 sm:px-2 py-0.5 rounded-full">
            {profile.achievements?.length || 0} achievements
          </span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {!profile.achievements || profile.achievements.length === 0 ? (
            <div className="sm:col-span-2 p-6 sm:p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-xs sm:text-sm text-gray-600">No achievements recorded</p>
            </div>
          ) : (
            profile.achievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                onRemove={() => {}}
                getAchievementTypeColor={getAchievementTypeColor}
              />
            ))
          )}
        </div>
        
        <div className="mt-4 sm:mt-5 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                Clubs
              </h3>
              <div className="flex flex-wrap gap-2">
                {!profile.clubs || profile.clubs.length === 0 ? (
                  <p className="text-[10px] sm:text-xs text-gray-600">No clubs joined</p>
                ) : (
                  profile.clubs.map((club, index) => (
                    <span
                      key={club.id || index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-[10px] sm:text-xs"
                    >
                      {club.name}
                    </span>
                  ))
                )}
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                Hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {!profile.hobbies || profile.hobbies.length === 0 ? (
                  <p className="text-[10px] sm:text-xs text-gray-600">No hobbies listed</p>
                ) : (
                  profile.hobbies.map((hobby, index) => {
                    const HobbyIcon = getHobbyIcon(hobby.name);
                    return (
                      <span
                        key={hobby.id || index}
                        className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-[10px] sm:text-xs flex items-center gap-1"
                      >
                        <HobbyIcon className="w-3 h-3" />
                        {hobby.name}
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 md:p-6"
      >
        <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
          <button className="group p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Download className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-xs sm:text-sm truncate">Download ID Card</p>
                <p className="text-[8px] sm:text-[10px] text-gray-600 truncate">Valid until June 2025</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={onEditProfile}
            className="group p-3 border border-gray-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-all text-left"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors">
                <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-xs sm:text-sm truncate">Update Profile</p>
                <p className="text-[8px] sm:text-[10px] text-gray-600 truncate">Edit information</p>
              </div>
            </div>
          </button>
          
          <button className="group p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all text-left xs:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <FileCheck className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-xs sm:text-sm truncate">View Documents</p>
                <p className="text-[8px] sm:text-[10px] text-gray-600 truncate">Certificates & reports</p>
              </div>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Profile Status */}
      <div className="p-3 sm:p-4 bg-linear-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-200">
        <div className="flex items-start gap-2 sm:gap-3">
          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-emerald-800 text-xs sm:text-sm">Profile Complete & Verified</p>
            <p className="text-[10px] sm:text-xs text-emerald-700">All information is up-to-date and verified</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================== MAIN PROFILE COMPONENT ==================
const Profile = () => {
  const { studentId } = useParams();
  const { user, isAuthenticated, getUserRole } = useAuth();
  const navigate = useNavigate();
  
  // State for the main component
  const [currentView, setCurrentView] = useState('loading');
  const [isEditing, setIsEditing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  
  // New club/hobby input states
  const [newClub, setNewClub] = useState('');
  const [newHobby, setNewHobby] = useState('');
  
  // Profile state
  const [profile, setProfile] = useState({
    id: null,
    studentId: '',
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    nationality: '',
    religion: '',
    category: '',
    profilePicture: null,
    
    // Academic
    grade: '',
    rollNumber: '',
    academicYear: '',
    classTeacher: '',
    house: '',
    admissionDate: '',
    
    // Contact
    address: '',
    phone: '',
    email: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyRelation: '',
    
    // Medical
    height: '',
    weight: '',
    bloodPressure: '',
    lastMedicalCheckup: '',
    doctorName: '',
    clinicName: '',
    
    // Transport
    transportMode: '',
    busRoute: '',
    busStop: '',
    busNumber: '',
    driverName: '',
    driverContact: '',
    pickupTime: '',
    dropTime: '',
    transportFee: 0,
    transportFeeStatus: 'PENDING',
    
    // Related data
    familyMembers: [],
    medicalRecords: [],
    achievements: [],
    interests: [],
    
    // Derived UI fields - now as arrays of objects
    allergies: [],
    medications: [],
    medicalConditions: [],
    clubs: [],
    hobbies: [],
  });

  // Form state for new items
  const [newFamilyMember, setNewFamilyMember] = useState({
    relation: 'FATHER',
    fullName: '',
    occupation: '',
    phone: '',
    email: '',
    isPrimaryContact: false,
    isEmergencyContact: false
  });

  const [newAllergy, setNewAllergy] = useState({
    recordType: 'ALLERGY',
    name: '',
    severity: 'MILD',
    notes: ''
  });

  const [newAchievement, setNewAchievement] = useState({
    title: '',
    type: 'ACADEMIC',
    level: 'SCHOOL',
    year: new Date().getFullYear(),
    description: '',
    award: ''
  });

  const STEPS = useMemo(() => [
    { id: 1, title: 'Personal', icon: User, description: 'Basic details' },
    { id: 2, title: 'Contact', icon: MapPin, description: 'Address & emergency' },
    { id: 3, title: 'Family', icon: Users, description: 'Family members' },
    { id: 4, title: 'Medical', icon: Heart, description: 'Health records' },
    { id: 5, title: 'Transport', icon: Car, description: 'Commute details' },
    { id: 6, title: 'Achievements', icon: Award, description: 'Awards & activities' },
    { id: 7, title: 'Review', icon: CheckCircle, description: 'Final review' },
  ], []);

  // ================== UTILITY FUNCTIONS ==================
  const formatDate = useCallback((dateString) => {
    if (!dateString) return 'Not specified';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return dateString;
    }
  }, []);

  const calculateAge = useCallback((dateString) => {
    if (!dateString) return 0;
    try {
      const today = new Date();
      const birthDate = new Date(dateString);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      return age;
    } catch (e) {
      return 0;
    }
  }, []);

  const getSeverityColor = useCallback((severity) => {
    if (!severity) return 'bg-gray-100 text-gray-800';
    switch (severity.toUpperCase()) {
      case 'SEVERE': return 'bg-red-100 text-red-800';
      case 'MODERATE': return 'bg-amber-100 text-amber-800';
      case 'MILD': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const getAchievementTypeColor = useCallback((type) => {
    if (!type) return 'bg-gray-100 text-gray-800';
    switch (type.toUpperCase()) {
      case 'ACADEMIC': return 'bg-blue-100 text-blue-800';
      case 'SPORTS': return 'bg-green-100 text-green-800';
      case 'ARTS': return 'bg-purple-100 text-purple-800';
      case 'CULTURAL': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const getHobbyIcon = useCallback((hobby) => {
    if (!hobby) return Activity;
    const hobbyLower = hobby.toLowerCase();
    if (hobbyLower.includes('read') || hobbyLower.includes('book')) return Book;
    if (hobbyLower.includes('football') || hobbyLower.includes('soccer')) return Target;
    if (hobbyLower.includes('paint') || hobbyLower.includes('art')) return Palette;
    if (hobbyLower.includes('code') || hobbyLower.includes('program')) return Code;
    if (hobbyLower.includes('music')) return Music;
    if (hobbyLower.includes('basketball')) return Activity;
    if (hobbyLower.includes('gym') || hobbyLower.includes('workout')) return Dumbbell;
    if (hobbyLower.includes('science') || hobbyLower.includes('lab')) return Microscope;
    if (hobbyLower.includes('language')) return Languages;
    if (hobbyLower.includes('movie') || hobbyLower.includes('video')) return Video;
    return Activity;
  }, []);

  // ================== CLUB/HOBBY HANDLERS ==================
  const handleAddClub = useCallback(() => {
    if (newClub.trim()) {
      const newClubObj = {
        id: null, // Will be assigned by backend
        interestType: 'CLUB',
        name: newClub.trim(),
        description: '' // Optional description
      };
      
      setProfile(prev => ({
        ...prev,
        clubs: [...(prev.clubs || []), newClubObj],
        interests: [...(prev.interests || []), newClubObj]
      }));
      setNewClub('');
    }
  }, [newClub]);

  const handleRemoveClub = useCallback((index) => {
    setProfile(prev => {
      const clubToRemove = prev.clubs[index];
      return {
        ...prev,
        clubs: prev.clubs.filter((_, i) => i !== index),
        interests: prev.interests.filter(i => 
          !(i.interestType === 'CLUB' && i.name === clubToRemove.name)
        )
      };
    });
  }, []);

  const handleAddHobby = useCallback(() => {
    if (newHobby.trim()) {
      const newHobbyObj = {
        id: null, // Will be assigned by backend
        interestType: 'HOBBY',
        name: newHobby.trim(),
        description: '' // Optional description
      };
      
      setProfile(prev => ({
        ...prev,
        hobbies: [...(prev.hobbies || []), newHobbyObj],
        interests: [...(prev.interests || []), newHobbyObj]
      }));
      setNewHobby('');
    }
  }, [newHobby]);

  const handleRemoveHobby = useCallback((index) => {
    setProfile(prev => {
      const hobbyToRemove = prev.hobbies[index];
      return {
        ...prev,
        hobbies: prev.hobbies.filter((_, i) => i !== index),
        interests: prev.interests.filter(i => 
          !(i.interestType === 'HOBBY' && i.name === hobbyToRemove.name)
        )
      };
    });
  }, []);

  // ================== DATA TRANSFORMATION FUNCTIONS ==================
const transformBackendToFrontend = useCallback((data) => {
  // Split medical records into categories
  const allergies = data.medicalRecords?.filter(r => r.recordType === 'ALLERGY').map(a => ({
    id: a.id,
    name: a.name,
    severity: a.severity,
    notes: a.notes
  })) || [];
  
  const medications = data.medicalRecords?.filter(r => r.recordType === 'MEDICATION').map(m => ({
    id: m.id,
    name: m.name,
    frequency: m.frequency,
    notes: m.notes,
    prescribedBy: m.prescribedBy
  })) || [];
  
  const medicalConditions = data.medicalRecords?.filter(r => r.recordType === 'CONDITION').map(c => ({
    id: c.id,
    name: c.name,
    severity: c.severity,
    notes: c.notes
  })) || [];

  // Handle clubs and hobbies - they can come as either:
  // 1. Root-level arrays of strings (as in your response)
  // 2. Objects inside the interests array
  let clubs = [];
  let hobbies = [];

  // First, try to get from root-level properties (as in your response)
  if (data.clubs && Array.isArray(data.clubs)) {
    clubs = data.clubs.map(clubName => ({
      id: null, // String format doesn't have IDs
      interestType: 'CLUB',
      name: clubName,
      description: ''
    }));
  }
  
  if (data.hobbies && Array.isArray(data.hobbies)) {
    hobbies = data.hobbies.map(hobbyName => ({
      id: null, // String format doesn't have IDs
      interestType: 'HOBBY',
      name: hobbyName,
      description: ''
    }));
  }

  // If root-level properties are empty, try to get from interests array
  if (clubs.length === 0 && data.interests) {
    clubs = data.interests.filter(i => i.interestType === 'CLUB').map(c => ({
      id: c.id,
      interestType: c.interestType,
      name: c.name,
      description: c.description
    }));
  }
  
  if (hobbies.length === 0 && data.interests) {
    hobbies = data.interests.filter(i => i.interestType === 'HOBBY').map(h => ({
      id: h.id,
      interestType: h.interestType,
      name: h.name,
      description: h.description
    }));
  }

  return {
    id: data.id,
    studentId: data.studentId,
    fullName: data.fullName,
    dateOfBirth: data.dateOfBirth,
    gender: data.gender,
    bloodGroup: data.bloodGroup,
    nationality: data.nationality,
    religion: data.religion,
    category: data.category,
    profilePicture: data.profilePicture,
    
    // Academic
    grade: data.grade,
    rollNumber: data.rollNumber,
    academicYear: data.academicYear,
    classTeacher: data.classTeacher,
    house: data.house,
    admissionDate: data.admissionDate,
    
    // Contact
    address: data.address,
    phone: data.phone,
    email: data.email,
    emergencyContactName: data.emergencyContactName,
    emergencyContactPhone: data.emergencyContactPhone,
    emergencyRelation: data.emergencyRelation,
    
    // Medical
    height: data.height,
    weight: data.weight,
    bloodPressure: data.bloodPressure,
    lastMedicalCheckup: data.lastMedicalCheckup,
    doctorName: data.doctorName,
    clinicName: data.clinicName,
    
    // Transport
    transportMode: data.transportMode,
    busRoute: data.busRoute,
    busStop: data.busStop,
    busNumber: data.busNumber,
    driverName: data.driverName,
    driverContact: data.driverContact,
    pickupTime: data.pickupTime,
    dropTime: data.dropTime,
    transportFee: data.transportFee || 0,
    transportFeeStatus: data.transportFeeStatus || 'PENDING',
    
    // Collections
    familyMembers: data.familyMembers?.map(m => ({
      id: m.id,
      relation: m.relation,
      fullName: m.fullName,
      occupation: m.occupation,
      phone: m.phone,
      email: m.email,
      isPrimaryContact: m.isPrimaryContact,
      isEmergencyContact: m.isEmergencyContact
    })) || [],
    
    medicalRecords: data.medicalRecords || [],
    achievements: data.achievements?.map(a => ({
      id: a.id,
      title: a.title,
      type: a.type,
      level: a.level,
      year: a.year,
      description: a.description,
      award: a.award,
      certificatePath: a.certificatePath,
      verified: a.verified
    })) || [],
    
    interests: data.interests || [],
    
    // Fee information
    totalFee: data.totalFee || 0,
    paidAmount: data.paidAmount || 0,
    pendingAmount: data.pendingAmount || 0,
    feeStatus: data.feeStatus || 'PENDING',
    
    // Derived UI fields
    allergies,
    medications,
    medicalConditions,
    clubs,  // Now properly populated from either root level or interests
    hobbies, // Now properly populated from either root level or interests
  };
}, []);

const transformFrontendToBackend = useCallback((frontendProfile, isNew = false) => {
  // Build medical records array from allergies, medications, conditions
  const medicalRecords = [
    ...frontendProfile.allergies.map(a => ({
      id: a.id,
      recordType: 'ALLERGY',
      name: a.name,
      severity: a.severity,
      notes: a.notes
    })),
    ...frontendProfile.medications.map(m => ({
      id: m.id,
      recordType: 'MEDICATION',
      name: m.name,
      frequency: m.frequency,
      notes: m.notes,
      prescribedBy: m.prescribedBy
    })),
    ...frontendProfile.medicalConditions.map(c => ({
      id: c.id,
      recordType: 'CONDITION',
      name: c.name,
      severity: c.severity,
      notes: c.notes
    }))
  ];

  // Create an object to store existing interests by their composite key (type+name)
  // Using a plain object instead of Map to avoid constructor issues
  const existingInterestsMap = {};
  
  // Use the full interests array from profile if available
  if (frontendProfile.interests && Array.isArray(frontendProfile.interests)) {
    frontendProfile.interests.forEach(interest => {
      if (interest && interest.interestType && interest.name) {
        const key = `${interest.interestType}:${interest.name}`;
        existingInterestsMap[key] = interest;
      }
    });
  }

  // Build interests array from clubs and hobbies, preserving IDs
  const interests = [
    // Process clubs - now clubs are objects with name property
    ...(frontendProfile.clubs || []).map(club => {
      // Handle both string clubs (old format) and object clubs (new format)
      const clubName = typeof club === 'string' ? club : club.name;
      const key = `CLUB:${clubName}`;
      const existing = existingInterestsMap[key];
      
      return {
        id: existing?.id || (typeof club === 'object' && club.id ? club.id : null), // Include ID if it exists
        interestType: 'CLUB',
        name: clubName
      };
    }),
    // Process hobbies - now hobbies are objects with name property
    ...(frontendProfile.hobbies || []).map(hobby => {
      // Handle both string hobbies (old format) and object hobbies (new format)
      const hobbyName = typeof hobby === 'string' ? hobby : hobby.name;
      const key = `HOBBY:${hobbyName}`;
      const existing = existingInterestsMap[key];
      
      return {
        id: existing?.id || (typeof hobby === 'object' && hobby.id ? hobby.id : null), // Include ID if it exists
        interestType: 'HOBBY',
        name: hobbyName
      };
    })
  ];

  // Filter out any null/undefined interests and remove duplicates
  const uniqueInterests = [];
  const seenKeys = new Set(); // Set is fine here, it's the Map that was causing issues
  
  interests.filter(interest => interest && interest.name).forEach(interest => {
    const key = `${interest.interestType}:${interest.name}`;
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      uniqueInterests.push(interest);
    }
  });

  const baseDto = {
    fullName: frontendProfile.fullName,
    dateOfBirth: frontendProfile.dateOfBirth,
    gender: frontendProfile.gender,
    bloodGroup: frontendProfile.bloodGroup,
    nationality: frontendProfile.nationality,
    religion: frontendProfile.religion,
    category: frontendProfile.category,
    grade: frontendProfile.grade,
    rollNumber: frontendProfile.rollNumber,
    classTeacher: frontendProfile.classTeacher,
    house: frontendProfile.house,
    address: frontendProfile.address,
    phone: frontendProfile.phone,
    email: frontendProfile.email || user?.email,
    emergencyContactName: frontendProfile.emergencyContactName,
    emergencyContactPhone: frontendProfile.emergencyContactPhone,
    emergencyRelation: frontendProfile.emergencyRelation,
    height: frontendProfile.height,
    weight: frontendProfile.weight,
    bloodPressure: frontendProfile.bloodPressure,
    lastMedicalCheckup: frontendProfile.lastMedicalCheckup,
    doctorName: frontendProfile.doctorName,
    clinicName: frontendProfile.clinicName,
    transportMode: frontendProfile.transportMode,
    busRoute: frontendProfile.busRoute,
    busStop: frontendProfile.busStop,
    busNumber: frontendProfile.busNumber,
    driverName: frontendProfile.driverName,
    driverContact: frontendProfile.driverContact,
    pickupTime: frontendProfile.pickupTime,
    dropTime: frontendProfile.dropTime,
    
    // Include related entities
    medicalRecords: medicalRecords,
    interests: uniqueInterests
  };

  if (isNew) {
    return {
      ...baseDto,
      studentId: frontendProfile.studentId || `STU${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      admissionDate: frontendProfile.admissionDate || new Date().toISOString().split('T')[0],
      academicYear: frontendProfile.academicYear || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
      email: user?.email || frontendProfile.email,
    };
  }

  return baseDto;
}, [user]);

  // ================== API & HANDLER FUNCTIONS ==================
  const handleInputChange = useCallback((field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  }, []);

  const nextStep = useCallback(() => {
    // Validate current step before proceeding
    if (currentStep === 1) {
      if (!profile.fullName || !profile.dateOfBirth || !profile.gender || !profile.grade) {
        Swal.fire({
          title: 'Required Fields Missing',
          text: 'Please fill in all required fields (marked with *) before proceeding.',
          icon: 'warning',
          confirmButtonText: 'OK',
          customClass: {
            popup: 'rounded-2xl mx-2',
            title: 'text-sm sm:text-base',
            confirmButton: 'px-3 py-2 text-xs sm:text-sm'
          }
        });
        return;
      }
    }
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, STEPS.length, profile]);

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const handleAddFamilyMember = useCallback(async () => {
    if (!profile.id) {
      Swal.fire({
        title: 'Error!',
        text: 'Please save the basic profile first before adding family members.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    try {
      const response = await axiosInstance.post(`/v1/students/${profile.id}/family-members`, newFamilyMember);
      
      setProfile(prev => ({
        ...prev,
        familyMembers: [...prev.familyMembers, response.data]
      }));
      
      setNewFamilyMember({
        relation: 'FATHER',
        fullName: '',
        occupation: '',
        phone: '',
        email: '',
        isPrimaryContact: false,
        isEmergencyContact: false
      });
      
      Swal.fire({
        title: 'Success!',
        text: 'Family member added successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error adding family member:', err);
      Swal.fire({
        title: 'Error!',
        text: err.response?.data?.error || err.response?.data?.message || 'Failed to add family member. Please try again.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, [newFamilyMember, profile.id]);

  const handleRemoveFamilyMember = useCallback(async (memberId) => {
    try {
      await axiosInstance.delete(`/v1/students/family-members/${memberId}`);
      setProfile(prev => ({
        ...prev,
        familyMembers: prev.familyMembers.filter(member => member.id !== memberId)
      }));
      Swal.fire({
        title: 'Removed!',
        text: 'Family member removed successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error removing family member:', err);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to remove family member.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, []);

  const handleAddAllergy = useCallback(async () => {
    if (!profile.id) {
      Swal.fire({
        title: 'Error!',
        text: 'Please save the basic profile first before adding allergies.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    try {
      const response = await axiosInstance.post(`/v1/students/${profile.id}/medical-records`, newAllergy);
      
      setProfile(prev => ({
        ...prev,
        medicalRecords: [...prev.medicalRecords, response.data],
        allergies: [...prev.allergies, {
          id: response.data.id,
          name: response.data.name,
          severity: response.data.severity,
          notes: response.data.notes
        }]
      }));
      
      setNewAllergy({ recordType: 'ALLERGY', name: '', severity: 'MILD', notes: '' });
      
      Swal.fire({
        title: 'Success!',
        text: 'Allergy added successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error adding allergy:', err);
      Swal.fire({
        title: 'Error!',
        text: err.response?.data?.error || err.response?.data?.message || 'Failed to add allergy.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, [newAllergy, profile.id]);

  const handleRemoveAllergy = useCallback(async (allergyId) => {
    try {
      await axiosInstance.delete(`/v1/students/medical-records/${allergyId}`);
      setProfile(prev => ({
        ...prev,
        medicalRecords: prev.medicalRecords.filter(r => r.id !== allergyId),
        allergies: prev.allergies.filter(allergy => allergy.id !== allergyId)
      }));
      Swal.fire({
        title: 'Removed!',
        text: 'Allergy removed successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error removing allergy:', err);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to remove allergy.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, []);

  const handleAddAchievement = useCallback(async () => {
    if (!profile.id) {
      Swal.fire({
        title: 'Error!',
        text: 'Please save the basic profile first before adding achievements.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    try {
      const response = await axiosInstance.post(`/v1/students/${profile.id}/achievements`, newAchievement);
      
      setProfile(prev => ({
        ...prev,
        achievements: [...prev.achievements, response.data]
      }));
      
      setNewAchievement({
        title: '',
        type: 'ACADEMIC',
        level: 'SCHOOL',
        year: new Date().getFullYear(),
        description: '',
        award: ''
      });
      
      Swal.fire({
        title: 'Success!',
        text: 'Achievement added successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error adding achievement:', err);
      Swal.fire({
        title: 'Error!',
        text: err.response?.data?.error || err.response?.data?.message || 'Failed to add achievement.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, [newAchievement, profile.id]);

  const handleRemoveAchievement = useCallback(async (achievementId) => {
    try {
      await axiosInstance.delete(`/v1/students/achievements/${achievementId}`);
      setProfile(prev => ({
        ...prev,
        achievements: prev.achievements.filter(achievement => achievement.id !== achievementId)
      }));
      Swal.fire({
        title: 'Removed!',
        text: 'Achievement removed successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error removing achievement:', err);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to remove achievement.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, []);

  const handleProfilePictureUpload = useCallback(async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!profile.id) {
      Swal.fire({
        title: 'Error!',
        text: 'Please save the basic profile first before uploading a picture.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await axiosInstance.post(`/v1/students/${profile.id}/upload-profile-picture`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      setProfile(prev => ({ ...prev, profilePicture: response.data.profilePicture }));
      
      Swal.fire({
        title: 'Success!',
        text: 'Profile picture uploaded successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl mx-2'
        }
      });
    } catch (err) {
      console.error('Error uploading profile picture:', err);
      Swal.fire({
        title: 'Error!',
        text: err.response?.data?.error || err.response?.data?.message || 'Failed to upload profile picture.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    }
  }, [profile.id]);

  const handleSave = useCallback(async () => {
    // Validate required fields
    if (!profile.fullName || !profile.dateOfBirth || !profile.gender || !profile.grade || !profile.email) {
      Swal.fire({
        title: 'Validation Error',
        text: 'Please fill in all required fields (marked with *).',
        icon: 'warning',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    const confirmCheckbox = document.getElementById('confirm');
    if (currentStep === STEPS.length && (!confirmCheckbox || !confirmCheckbox.checked)) {
      Swal.fire({
        title: 'Confirmation Required',
        text: 'Please confirm that all information is accurate before submitting.',
        icon: 'warning',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
      return;
    }

    setSaving(true);
    
    try {
      const updateData = transformFrontendToBackend(profile, !profile.id);
      
      // Log the data being sent (for debugging)
      console.log('Saving profile with data:', updateData);
      
      let response;
      if (profile.id) {
        response = await axiosInstance.put(`/v1/students/${profile.id}`, updateData);
      } else {
        response = await axiosInstance.post('/v1/students', updateData);
      }
      
      // Log the response
      console.log('Profile saved, response:', response.data);
      
      const transformedProfile = transformBackendToFrontend(response.data);
      setProfile(transformedProfile);
      
      Swal.fire({
        title: profile.id ? 'Profile Updated!' : 'Profile Created!',
        text: profile.id ? 'Your profile changes have been saved successfully.' : 'Your student profile has been created successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      }).then(() => {
        setCurrentView('view');
        setIsEditing(false);
        setCurrentStep(1);
      });
    } catch (err) {
      console.error('Error saving profile:', err);
      console.error('Error details:', err.response?.data);
      Swal.fire({
        title: 'Save Failed!',
        text: err.response?.data?.error || err.response?.data?.message || 'There was an error saving your profile. Please try again.',
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'rounded-2xl mx-2',
          title: 'text-sm sm:text-base',
          confirmButton: 'px-3 py-2 text-xs sm:text-sm'
        }
      });
    } finally {
      setSaving(false);
    }
  }, [profile, transformFrontendToBackend, transformBackendToFrontend, currentStep, STEPS.length]);

  // ================== DATA FETCHING ==================
  const fetchProfileData = useCallback(async () => {
    setCurrentView('loading');
    setError(null);
    
    try {
      if (!isAuthenticated || !user) {
        throw new Error('User not authenticated. Please login.');
      }

      const userRole = getUserRole();
      if (userRole !== 'STUDENT') {
        throw new Error('This profile page is only available for students.');
      }

      let response;

      try {
        response = await axiosInstance.get(`/v1/students/by-email/${encodeURIComponent(user.email)}`);
        
        const transformedProfile = transformBackendToFrontend(response.data);
        setProfile(transformedProfile);
        setCurrentView('view');
        
      } catch (fetchError) {
        const errorStatus = fetchError.response?.status;
        const errorMessage = fetchError.response?.data?.message || fetchError.response?.data?.error || '';
        
        const isNotFoundError = errorStatus === 404 || 
                              (errorStatus === 400 && errorMessage.toLowerCase().includes('not found')) ||
                              errorMessage.toLowerCase().includes('no student found');
        
        if (isNotFoundError) {
          // Initialize empty profile for new student
          setProfile(prev => ({
            ...prev,
            email: user.email,
            fullName: user.fullName || user.username || '',
          }));
          setCurrentView('create');
        } else {
          throw fetchError;
        }
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to load profile data.');
      setCurrentView('error');
    }
  }, [isAuthenticated, user, getUserRole, transformBackendToFrontend]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  // ================== STEP CONTENT RENDERER ==================
  const renderStepContent = useCallback(() => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Personal Information</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 1 of {STEPS.length}</span>
            </div>
            
            {/* Profile Picture Upload */}
            <div className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl border-2 border-dashed border-blue-200">
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-linear-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                  {profile.profilePicture ? (
                    <img
                      src={profile.profilePicture}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400" />
                  )}
                </div>
                <label className="absolute bottom-0 right-0 p-1.5 sm:p-2 bg-blue-600 text-white rounded-full cursor-pointer hover:bg-blue-700 transition-colors">
                  <Camera className="w-3 h-3 sm:w-4 sm:h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfilePictureUpload}
                  />
                </label>
              </div>
              <div className="text-center">
                <p className="font-medium text-gray-900 text-xs sm:text-sm truncate max-w-40 sm:max-w-60">
                  {profile.fullName || user?.fullName || user?.username || 'Student'}
                </p>
                <p className="text-[10px] sm:text-xs text-gray-600">ID: {profile.studentId || 'Not assigned'}</p>
              </div>
              <p className="text-[8px] sm:text-[10px] text-gray-500 text-center">Click camera icon to upload new photo</p>
            </div>
            
            {/* Form Fields */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={profile.fullName || ''}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-xs sm:text-sm"
                  placeholder="Enter full name"
                  required
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={profile.dateOfBirth || ''}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  required
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">Gender <span className="text-red-500">*</span></label>
                <select
                  value={profile.gender || ''}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">Blood Group</label>
                <select
                  value={profile.bloodGroup || ''}
                  onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                >
                  <option value="">Select Blood Group</option>
                  <option value="A_PLUS">A+</option>
                  <option value="A_MINUS">A-</option>
                  <option value="B_PLUS">B+</option>
                  <option value="B_MINUS">B-</option>
                  <option value="O_PLUS">O+</option>
                  <option value="O_MINUS">O-</option>
                  <option value="AB_PLUS">AB+</option>
                  <option value="AB_MINUS">AB-</option>
                </select>
              </div>
              
              <div className="xs:col-span-2 space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Grade/Class <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={profile.grade || ''}
                  onChange={(e) => handleInputChange('grade', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="e.g., 10-A"
                  required
                />
              </div>
              
              <div className="xs:col-span-2 space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">Roll Number</label>
                <input
                  type="text"
                  value={profile.rollNumber || ''}
                  onChange={(e) => handleInputChange('rollNumber', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="Enter roll number"
                />
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Contact Details</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 2 of {STEPS.length}</span>
            </div>
            
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              <div className="xs:col-span-2 space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={profile.address || ''}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm h-20 sm:h-24"
                  placeholder="Enter complete address"
                  required
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={profile.phone || ''}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="Enter phone number"
                  required
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={profile.email || user?.email || ''}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="Enter email"
                  required
                  disabled={!!user?.email}
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Emergency Contact <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={profile.emergencyContactName || ''}
                  onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="Enter emergency contact name"
                  required
                />
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Emergency Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={profile.emergencyContactPhone || ''}
                  onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  placeholder="Enter emergency phone"
                  required
                />
              </div>
              
              <div className="xs:col-span-2 space-y-1 sm:space-y-2">
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700">
                  Emergency Relation <span className="text-red-500">*</span>
                </label>
                <select
                  value={profile.emergencyRelation || ''}
                  onChange={(e) => handleInputChange('emergencyRelation', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  required
                >
                  <option value="">Select Relationship</option>
                  <option value="FATHER">Father</option>
                  <option value="MOTHER">Mother</option>
                  <option value="GUARDIAN">Guardian</option>
                  <option value="SIBLING">Sibling</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg sm:rounded-xl p-3 sm:p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 shrink-0 mt-0.5" />
                <p className="text-[10px] sm:text-xs text-yellow-700">
                  Emergency contact information is crucial for school administration and medical emergencies.
                  Please ensure all information is accurate and up-to-date.
                </p>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Family Information</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 3 of {STEPS.length}</span>
            </div>
            
            {/* Add Family Member Form */}
            <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
              <h4 className="font-medium text-xs sm:text-sm">Add Family Member</h4>
              
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Relation</label>
                  <select
                    value={newFamilyMember.relation}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, relation: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  >
                    <option value="FATHER">Father</option>
                    <option value="MOTHER">Mother</option>
                    <option value="GUARDIAN">Guardian</option>
                    <option value="SIBLING">Sibling</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Full Name</label>
                  <input
                    type="text"
                    value={newFamilyMember.fullName}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter name"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Occupation</label>
                  <input
                    type="text"
                    value={newFamilyMember.occupation}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, occupation: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter occupation"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Phone</label>
                  <input
                    type="tel"
                    value={newFamilyMember.phone}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter phone"
                  />
                </div>
                
                <div className="xs:col-span-2 space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Email</label>
                  <input
                    type="email"
                    value={newFamilyMember.email}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter email (optional)"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <label className="flex items-center gap-1.5 sm:gap-2">
                  <input
                    type="checkbox"
                    checked={newFamilyMember.isPrimaryContact}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, isPrimaryContact: e.target.checked }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3 sm:w-4 sm:h-4"
                  />
                  <span className="text-[8px] sm:text-xs text-gray-700">Primary Contact</span>
                </label>
                
                <label className="flex items-center gap-1.5 sm:gap-2">
                  <input
                    type="checkbox"
                    checked={newFamilyMember.isEmergencyContact}
                    onChange={(e) => setNewFamilyMember(prev => ({ ...prev, isEmergencyContact: e.target.checked }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3 sm:w-4 sm:h-4"
                  />
                  <span className="text-[8px] sm:text-xs text-gray-700">Emergency Contact</span>
                </label>
              </div>
              
              <button
                onClick={handleAddFamilyMember}
                className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm w-full sm:w-auto"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                Add Family Member
              </button>
            </div>
            
            {/* Family Members List */}
            {profile.familyMembers && profile.familyMembers.length > 0 && (
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-medium text-gray-900 text-xs sm:text-sm">Added Family Members</h4>
                <div className="space-y-2">
                  {profile.familyMembers.map((member) => (
                    <FamilyMemberCard
                      key={member.id}
                      member={member}
                      onRemove={handleRemoveFamilyMember}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Medical Information</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 4 of {STEPS.length}</span>
            </div>
            
            {/* Medical Measurements */}
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Height</label>
                <input
                  type="text"
                  value={profile.height || ''}
                  onChange={(e) => handleInputChange('height', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  placeholder="e.g., 165 cm"
                />
              </div>
              
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Weight</label>
                <input
                  type="text"
                  value={profile.weight || ''}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  placeholder="e.g., 55 kg"
                />
              </div>
              
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Blood Pressure</label>
                <input
                  type="text"
                  value={profile.bloodPressure || ''}
                  onChange={(e) => handleInputChange('bloodPressure', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  placeholder="e.g., 120/80"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Last Checkup</label>
                <input
                  type="date"
                  value={profile.lastMedicalCheckup || ''}
                  onChange={(e) => handleInputChange('lastMedicalCheckup', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                />
              </div>
              
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Doctor Name</label>
                <input
                  type="text"
                  value={profile.doctorName || ''}
                  onChange={(e) => handleInputChange('doctorName', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  placeholder="Enter doctor name"
                />
              </div>
              
              <div className="xs:col-span-2 space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Clinic/Hospital</label>
                <input
                  type="text"
                  value={profile.clinicName || ''}
                  onChange={(e) => handleInputChange('clinicName', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  placeholder="Enter clinic/hospital name"
                />
              </div>
            </div>
            
            {/* Add Allergy Form */}
            <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
              <h4 className="font-medium text-xs sm:text-sm">Add Allergy</h4>
              
              <div className="grid grid-cols-1 xs:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Allergy Name</label>
                  <input
                    type="text"
                    value={newAllergy.name}
                    onChange={(e) => setNewAllergy(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter allergy"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Severity</label>
                  <select
                    value={newAllergy.severity}
                    onChange={(e) => setNewAllergy(prev => ({ ...prev, severity: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  >
                    <option value="MILD">Mild</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="SEVERE">Severe</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Notes</label>
                  <input
                    type="text"
                    value={newAllergy.notes}
                    onChange={(e) => setNewAllergy(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Additional notes"
                  />
                </div>
              </div>
              
              <button
                onClick={handleAddAllergy}
                className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm w-full sm:w-auto"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                Add Allergy
              </button>
            </div>
            
            {/* Allergies List */}
            {profile.allergies && profile.allergies.length > 0 && (
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-medium text-gray-900 text-xs sm:text-sm">Added Allergies</h4>
                <div className="space-y-2">
                  {profile.allergies.map((allergy) => (
                    <AllergyCard
                      key={allergy.id}
                      allergy={allergy}
                      onRemove={handleRemoveAllergy}
                      getSeverityColor={getSeverityColor}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Transport Details</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 5 of {STEPS.length}</span>
            </div>
            
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {/* Transport Mode Dropdown */}
              <div className="space-y-1">
                <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">
                  Transport Mode
                </label>
                <select
                  value={profile.transportMode || ''}
                  onChange={(e) => handleInputChange('transportMode', e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                >
                  <option value="">Select Mode</option>
                  <option value="SCHOOL_BUS">School Bus</option>
                  <option value="PRIVATE_VEHICLE">Private Vehicle</option>
                  <option value="PUBLIC_TRANSPORT">Public Transport</option>
                  <option value="WALKING">Walking</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              
              {/* Conditional Bus-related fields */}
              {profile.transportMode === 'SCHOOL_BUS' && (
                <div className="space-y-3 sm:space-y-4 mt-2 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-xs sm:text-sm text-blue-800 flex items-center gap-1">
                    <Bus className="w-4 h-4" />
                    Bus Details
                  </h4>
                  
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Bus Route</label>
                      <input
                        type="text"
                        value={profile.busRoute || ''}
                        onChange={(e) => handleInputChange('busRoute', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                        placeholder="Enter route"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Bus Stop</label>
                      <input
                        type="text"
                        value={profile.busStop || ''}
                        onChange={(e) => handleInputChange('busStop', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                        placeholder="Enter stop"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Bus Number</label>
                      <input
                        type="text"
                        value={profile.busNumber || ''}
                        onChange={(e) => handleInputChange('busNumber', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                        placeholder="Enter bus number"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Driver Name</label>
                      <input
                        type="text"
                        value={profile.driverName || ''}
                        onChange={(e) => handleInputChange('driverName', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                        placeholder="Enter driver name"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Driver Contact</label>
                      <input
                        type="tel"
                        value={profile.driverContact || ''}
                        onChange={(e) => handleInputChange('driverContact', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                        placeholder="Enter contact"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Pickup Time</label>
                      <input
                        type="time"
                        value={profile.pickupTime || ''}
                        onChange={(e) => handleInputChange('pickupTime', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Drop Time</label>
                      <input
                        type="time"
                        value={profile.dropTime || ''}
                        onChange={(e) => handleInputChange('dropTime', e.target.value)}
                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 6:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Achievements & Interests</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 6 of {STEPS.length}</span>
            </div>
            
            {/* Add Achievement Form */}
            <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
              <h4 className="font-medium text-xs sm:text-sm">Add Achievement</h4>
              
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                <div className="xs:col-span-2 space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Title</label>
                  <input
                    type="text"
                    value={newAchievement.title}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter achievement title"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Type</label>
                  <select
                    value={newAchievement.type}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  >
                    <option value="ACADEMIC">Academic</option>
                    <option value="SPORTS">Sports</option>
                    <option value="ARTS">Arts</option>
                    <option value="CULTURAL">Cultural</option>
                    <option value="LEADERSHIP">Leadership</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Level</label>
                  <select
                    value={newAchievement.level}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, level: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  >
                    <option value="SCHOOL">School</option>
                    <option value="DISTRICT">District</option>
                    <option value="STATE">State</option>
                    <option value="NATIONAL">National</option>
                    <option value="INTERNATIONAL">International</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Year</label>
                  <input
                    type="number"
                    value={newAchievement.year}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, year: parseInt(e.target.value) || new Date().getFullYear() }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                  />
                </div>
                
                <div className="xs:col-span-2 space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Description</label>
                  <textarea
                    value={newAchievement.description}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter description"
                    rows={2}
                  />
                </div>
                
                <div className="xs:col-span-2 space-y-1">
                  <label className="block text-[8px] sm:text-[10px] font-medium text-gray-600">Award/Certificate</label>
                  <input
                    type="text"
                    value={newAchievement.award}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, award: e.target.value }))}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm"
                    placeholder="Enter award details"
                  />
                </div>
              </div>
              
              <button
                onClick={handleAddAchievement}
                className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm w-full sm:w-auto"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                Add Achievement
              </button>
            </div>
            
            {/* Achievements List */}
            {profile.achievements && profile.achievements.length > 0 && (
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-medium text-gray-900 text-xs sm:text-sm">Added Achievements</h4>
                <div className="grid grid-cols-1 gap-2">
                  {profile.achievements.map((achievement) => (
                    <AchievementCard
                      key={achievement.id}
                      achievement={achievement}
                      onRemove={handleRemoveAchievement}
                      getAchievementTypeColor={getAchievementTypeColor}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {/* Clubs Section - Individual Tag Input */}
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-xs sm:text-sm mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  Clubs
                </h4>
                
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newClub}
                    onChange={(e) => setNewClub(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && newClub.trim()) {
                        handleAddClub();
                      }
                    }}
                    className="flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                    placeholder="Enter club name"
                  />
                  <button
                    onClick={handleAddClub}
                    disabled={!newClub.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm whitespace-nowrap"
                  >
                    Add Club
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {profile.clubs && profile.clubs.length > 0 ? (
                    profile.clubs.map((club, index) => (
                      <span
                        key={club.id || index}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm"
                      >
                        {club.name}
                        <button
                          onClick={() => handleRemoveClub(index)}
                          className="hover:text-red-600 ml-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  ) : (
                    <p className="text-xs sm:text-sm text-gray-500">No clubs added yet</p>
                  )}
                </div>
              </div>

              {/* Hobbies Section - Individual Tag Input */}
              <div className="mt-6">
                <h4 className="font-medium text-xs sm:text-sm mb-2 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-500" />
                  Hobbies
                </h4>
                
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newHobby}
                    onChange={(e) => setNewHobby(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && newHobby.trim()) {
                        handleAddHobby();
                      }
                    }}
                    className="flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                    placeholder="Enter hobby name"
                  />
                  <button
                    onClick={handleAddHobby}
                    disabled={!newHobby.trim()}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm whitespace-nowrap"
                  >
                    Add Hobby
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {profile.hobbies && profile.hobbies.length > 0 ? (
                    profile.hobbies.map((hobby, index) => {
                      const HobbyIcon = getHobbyIcon(hobby.name);
                      return (
                        <span
                          key={hobby.id || index}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-xs sm:text-sm"
                        >
                          <HobbyIcon className="w-3 h-3" />
                          {hobby.name}
                          <button
                            onClick={() => handleRemoveHobby(index)}
                            className="hover:text-red-600 ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })
                  ) : (
                    <p className="text-xs sm:text-sm text-gray-500">No hobbies added yet</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 7:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-semibold">Review & Submit</h3>
              <span className="text-[10px] sm:text-xs text-blue-600">Step 7 of {STEPS.length}</span>
            </div>
            
            <div className="space-y-4">
              <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-lg sm:rounded-xl p-4 sm:p-5 border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Profile Summary</h4>
                </div>
                
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h5 className="font-medium text-gray-700 text-xs sm:text-sm">Personal</h5>
                    <div className="text-[10px] sm:text-xs space-y-1">
                      <p><span className="text-gray-500">Name:</span> {profile.fullName || 'Not set'}</p>
                      <p><span className="text-gray-500">DOB:</span> {formatDate(profile.dateOfBirth) || 'Not set'}</p>
                      <p><span className="text-gray-500">Gender:</span> {profile.gender || 'Not set'}</p>
                      <p><span className="text-gray-500">Grade:</span> {profile.grade || 'Not set'}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h5 className="font-medium text-gray-700 text-xs sm:text-sm">Contact</h5>
                    <div className="text-[10px] sm:text-xs space-y-1">
                      <p className="truncate"><span className="text-gray-500">Phone:</span> {profile.phone || 'Not set'}</p>
                      <p className="truncate"><span className="text-gray-500">Email:</span> {profile.email || 'Not set'}</p>
                    </div>
                  </div>
                  
                  <div className="xs:col-span-2">
                    <h5 className="font-medium text-gray-700 text-xs sm:text-sm mb-1">Summary</h5>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-[8px] text-gray-500">Family</p>
                        <p className="text-xs font-bold">{profile.familyMembers?.length || 0}</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-[8px] text-gray-500">Allergies</p>
                        <p className="text-xs font-bold">{profile.allergies?.length || 0}</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-[8px] text-gray-500">Achievements</p>
                        <p className="text-xs font-bold">{profile.achievements?.length || 0}</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-[8px] text-gray-500">Clubs</p>
                        <p className="text-xs font-bold">{profile.clubs?.length || 0}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg sm:rounded-xl p-4">
                <div className="flex items-start gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <h4 className="font-semibold text-green-800 text-sm">Ready to Submit</h4>
                </div>
                
                <div className="space-y-3">
                  <p className="text-[10px] sm:text-xs text-green-700">
                    Please review all information carefully before submitting.
                  </p>
                  
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="confirm"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3 sm:w-4 sm:h-4"
                    />
                    <span className="text-[8px] sm:text-xs text-gray-700">
                      I confirm that all information provided is accurate
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  }, [
    currentStep,
    STEPS.length,
    profile,
    newFamilyMember,
    newAllergy,
    newAchievement,
    newClub,
    newHobby,
    user,
    handleInputChange,
    handleProfilePictureUpload,
    handleAddFamilyMember,
    handleRemoveFamilyMember,
    handleAddAllergy,
    handleRemoveAllergy,
    handleAddAchievement,
    handleRemoveAchievement,
    handleAddClub,
    handleRemoveClub,
    handleAddHobby,
    handleRemoveHobby,
    formatDate,
    getSeverityColor,
    getAchievementTypeColor,
    getHobbyIcon
  ]);

  // ================== VIEW HANDLERS ==================
  const handleEditProfile = () => {
    setIsEditing(true);
    setCurrentView('create');
    setCurrentStep(1);
  };

  const handleCancelEdit = () => {
    if (profile.id) {
      fetchProfileData();
      setCurrentView('view');
    } else {
      navigate('/dashboard');
    }
  };

  const handleRetry = () => {
    fetchProfileData();
  };

  const handleGoBack = () => {
    navigate('/dashboard');
  };

  // ================== RENDER CURRENT VIEW ==================
  switch (currentView) {
    case 'loading':
      return <LoadingView user={user} />;
    
    case 'error':
      return (
        <ErrorView 
          error={error} 
          onRetry={handleRetry} 
          onGoBack={handleGoBack} 
        />
      );
    
    case 'create':
      return (
        <CreateEditProfileView
          profile={profile}
          isNewProfile={!profile.id}
          currentStep={currentStep}
          steps={STEPS}
          newFamilyMember={newFamilyMember}
          newAllergy={newAllergy}
          newAchievement={newAchievement}
          newClub={newClub}
          newHobby={newHobby}
          saving={saving}
          user={user}
          onInputChange={handleInputChange}
          onNextStep={nextStep}
          onPrevStep={prevStep}
          onSave={handleSave}
          onCancel={handleCancelEdit}
          onAddFamilyMember={handleAddFamilyMember}
          onRemoveFamilyMember={handleRemoveFamilyMember}
          onUpdateNewFamilyMember={setNewFamilyMember}
          onAddAllergy={handleAddAllergy}
          onRemoveAllergy={handleRemoveAllergy}
          onUpdateNewAllergy={setNewAllergy}
          onAddAchievement={handleAddAchievement}
          onRemoveAchievement={handleRemoveAchievement}
          onUpdateNewAchievement={setNewAchievement}
          onAddClub={handleAddClub}
          onRemoveClub={handleRemoveClub}
          onAddHobby={handleAddHobby}
          onRemoveHobby={handleRemoveHobby}
          onUpdateNewClub={setNewClub}
          onUpdateNewHobby={setNewHobby}
          onProfilePictureUpload={handleProfilePictureUpload}
          formatDate={formatDate}
          renderStepContent={renderStepContent}
          getSeverityColor={getSeverityColor}
          getAchievementTypeColor={getAchievementTypeColor}
          getHobbyIcon={getHobbyIcon}
        />
      );
    
    case 'view':
      return (
        <ViewProfileView
          profile={profile}
          user={user}
          formatDate={formatDate}
          calculateAge={calculateAge}
          getSeverityColor={getSeverityColor}
          getAchievementTypeColor={getAchievementTypeColor}
          getHobbyIcon={getHobbyIcon}
          onEditProfile={handleEditProfile}
          onGoBack={handleGoBack}
        />
      );
    
    default:
      return <LoadingView user={user} />;
  }
};

export default Profile;