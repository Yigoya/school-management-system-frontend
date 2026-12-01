import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  StudentIcon, 
  PrisonIcon, 
  DocumentIcon, 
  PhotoIcon, 
  InfoIcon,
  ChevronDownIcon,
} from '../../components/ui/StudentIcons';
import { 
  useGetStudentQuery, 
  useCreateStudentMutation, 
  useUpdateStudentMutation,
  Student,
} from '../../services/api/studentApi';
import PersonalInfoStep from './form/PersonalInfoStep';
import InmateDetailsStep from './form/InmateDetailsStep';
import EducationalBackgroundStep from './form/EducationalBackgroundStep';
import DocumentsStep from './form/DocumentsStep';
import ReviewStep from './form/ReviewStep';

// Define schema for the form
const studentSchema = z.object({
  // Personal Info
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER'], { required_error: 'Gender is required' }),
  phone: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
  
  // Inmate Details
  inmateId: z.string().min(1, 'Inmate ID is required'),
  sentenceStart: z.string().min(1, 'Sentence start date is required'),
  sentenceEnd: z.string().min(1, 'Sentence end date is required'),
  crimeType: z.enum(['MINOR', 'MODERATE', 'SERIOUS', 'SEVERE'], { required_error: 'Crime type is required' }),
  securityLevel: z.number().min(1, 'Security level is required').max(5, 'Security level must be between 1 and 5'),
  medicalNotes: z.string().optional(),
  emergencyContact: z.string().optional(),
  
  // Educational Background
  currentSemester: z.number().min(1, 'Current semester is required').max(6, 'Maximum semester is 6'),
  isActive: z.boolean().default(true),
  
  // File uploads handled separately
  photo: z.any().optional(),
});

type StudentFormData = z.infer<typeof studentSchema>;

const StudentForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const isEditMode = !!id;
  
  // State
  const [currentStep, setCurrentStep] = useState(1);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [documents, setDocuments] = useState<Record<string, File>>({});
  
  // API hooks
  const { data: studentData, isLoading: isLoadingStudent } = useGetStudentQuery(id || '', { skip: !isEditMode });
  const [createStudent, { isLoading: isCreating, isSuccess: isCreateSuccess, error: createError }] = useCreateStudentMutation();
  const [updateStudent, { isLoading: isUpdating, isSuccess: isUpdateSuccess, error: updateError }] = useUpdateStudentMutation();
  
  // Form methods
  const methods = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      gender: 'MALE',
      crimeType: 'MODERATE',
      securityLevel: 1,
      currentSemester: 1,
      isActive: true,
    },
  });
  
  // Set form values if editing
  useEffect(() => {
    if (isEditMode && studentData?.data) {
      const student = studentData.data;
      
      methods.reset({
        email: student.user.email,
        firstName: student.user.profile.firstName,
        lastName: student.user.profile.lastName,
        gender: student.user.profile.gender as 'MALE' | 'FEMALE' | 'OTHER',
        phone: student.user.profile.phone,
        address: student.user.profile.address,
        
        inmateId: student.inmateInfo.inmateId,
        sentenceStart: new Date(student.inmateInfo.sentenceStart).toISOString().split('T')[0],
        sentenceEnd: new Date(student.inmateInfo.sentenceEnd).toISOString().split('T')[0],
        crimeType: student.inmateInfo.crimeType as 'MINOR' | 'MODERATE' | 'SERIOUS' | 'SEVERE',
        securityLevel: student.inmateInfo.securityLevel,
        medicalNotes: student.inmateInfo.medicalNotes || '',
        emergencyContact: student.inmateInfo.emergencyContact || '',
        
        currentSemester: student.currentSemester,
        isActive: student.user.isActive,
      });
      
      if (student.user.profile.photoUrl) {
        setPhotoPreview(student.user.profile.photoUrl);
      }
    }
  }, [isEditMode, studentData, methods]);
  
  // Handle photo upload
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      methods.setValue('photo', file);
    }
  };
  
  // Handle document upload
  const handleDocumentChange = (docName: string, file: File) => {
    setDocuments(prev => ({ ...prev, [docName]: file }));
  };
  
  // Submit form
  const handleSubmit = methods.handleSubmit(async (data) => {
    try {
      const formData = new FormData();
      
      // Add personal info
      formData.append('email', data.email);
      if (data.password) formData.append('password', data.password);
      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('gender', data.gender);
      formData.append('phone', data.phone);
      formData.append('address', data.address);
      
      // Add inmate details
      formData.append('inmateInfo[inmateId]', data.inmateId);
      formData.append('inmateInfo[sentenceStart]', data.sentenceStart);
      formData.append('inmateInfo[sentenceEnd]', data.sentenceEnd);
      formData.append('inmateInfo[crimeType]', data.crimeType);
      formData.append('inmateInfo[securityLevel]', data.securityLevel.toString());
      if (data.medicalNotes) formData.append('inmateInfo[medicalNotes]', data.medicalNotes);
      if (data.emergencyContact) formData.append('inmateInfo[emergencyContact]', data.emergencyContact);
      
      // Add educational background
      formData.append('currentSemester', data.currentSemester.toString());
      formData.append('isActive', data.isActive.toString());
      
      // Add photo
      if (photoFile) {
        formData.append('photo', photoFile);
      }
      
      // Add documents
      Object.entries(documents).forEach(([docName, file]) => {
        formData.append(`documents[${docName}]`, file);
      });
      
      if (isEditMode) {
        await updateStudent({ id: id || '', formData });
      } else {
        await createStudent(formData);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  });
  
  // Navigate after success
  useEffect(() => {
    if (isCreateSuccess || isUpdateSuccess) {
      navigate('/students');
    }
  }, [isCreateSuccess, isUpdateSuccess, navigate]);
  
  // Handle next/previous step
  const handleNextStep = async () => {
    let isValid = false;
    
    switch (currentStep) {
      case 1:
        isValid = await methods.trigger(['email', 'password', 'firstName', 'lastName', 'gender', 'phone', 'address']);
        break;
      case 2:
        isValid = await methods.trigger(['inmateId', 'sentenceStart', 'sentenceEnd', 'crimeType', 'securityLevel']);
        break;
      case 3:
        isValid = await methods.trigger(['currentSemester', 'isActive']);
        break;
      case 4:
        isValid = true; // Documents are optional
        break;
      case 5:
        return handleSubmit();
    }
    
    if (isValid) {
      setCurrentStep(prev => prev + 1);
    }
  };
  
  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };
  
  // Steps array
  const steps = [
    { id: 1, title: t('personalInformation'), icon: <StudentIcon className="w-5 h-5" /> },
    { id: 2, title: t('inmateDetails'), icon: <PrisonIcon className="w-5 h-5" /> },
    { id: 3, title: t('educationalBackground'), icon: <InfoIcon className="w-5 h-5" /> },
    { id: 4, title: t('documents'), icon: <DocumentIcon className="w-5 h-5" /> },
    { id: 5, title: t('review'), icon: <ChevronDownIcon className="w-5 h-5" /> },
  ];
  
  // Loading state
  if (isEditMode && isLoadingStudent) {
    return (
      <div className="flex justify-center items-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1a237e]"></div>
        <span className="ml-3 text-lg text-gray-700">{t('loading')}</span>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 bg-gradient-to-r from-[#1a237e] to-[#283593] text-white">
        <h1 className="text-2xl font-bold flex items-center">
          <StudentIcon className="w-6 h-6 mr-2" />
          {isEditMode ? t('editStudent') : t('addStudent')}
        </h1>
      </div>
      
      {/* Stepper */}
      <div className="p-4 bg-gray-50 border-b">
        <div className="flex items-center justify-center">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div 
                className={`flex flex-col items-center ${
                  currentStep === step.id 
                    ? 'text-[#1a237e]' 
                    : currentStep > step.id 
                      ? 'text-green-600' 
                      : 'text-gray-400'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === step.id 
                    ? 'bg-[#1a237e] text-white' 
                    : currentStep > step.id 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                }`}>
                  {step.id}
                </div>
                <div className="text-xs mt-1 font-medium">{step.title}</div>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`w-12 h-1 ${
                  currentStep > index + 1 ? 'bg-green-600' : 'bg-gray-200' 
                } mx-2`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <FormProvider {...methods}>
        <form className="p-6">
          {/* Error display */}
          {(createError || updateError) && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{t('errorSubmittingForm')}</p>
                </div>
              </div>
            </div>
          )}
          
          {/* Current step */}
          <div className="py-4">
            {currentStep === 1 && <PersonalInfoStep />}
            {currentStep === 2 && <InmateDetailsStep />}
            {currentStep === 3 && <EducationalBackgroundStep />}
            {currentStep === 4 && (
              <DocumentsStep 
                photoPreview={photoPreview}
                onPhotoChange={handlePhotoChange}
                onDocumentChange={handleDocumentChange}
              />
            )}
            {currentStep === 5 && (
              <ReviewStep
                formData={methods.getValues()}
                photoPreview={photoPreview}
              />
            )}
          </div>
          
          {/* Navigation buttons */}
          <div className="pt-6 border-t border-gray-200 flex justify-between">
            <button
              type="button"
              disabled={currentStep === 1}
              className={`px-4 py-2 rounded-md ${
                currentStep === 1 
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
              onClick={handlePrevStep}
            >
              {t('previous')}
            </button>
            
            <button
              type="button"
              disabled={isCreating || isUpdating}
              className="px-4 py-2 bg-[#1a237e] text-white rounded-md hover:bg-[#0d1860] flex items-center"
              onClick={handleNextStep}
            >
              {isCreating || isUpdating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                  {t('loading')}
                </>
              ) : currentStep === 5 ? (
                t('submit')
              ) : (
                t('next')
              )}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default StudentForm; 