import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

const PersonalInfoStep = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  
  const { 
    register, 
    formState: { errors }
  } = useFormContext();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('personalInformation')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('personalInformationFormDescription')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
        {/* Email */}
        <div className="sm:col-span-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            {t('email')} *
          </label>
          <div className="mt-1">
            <input
              type="email"
              id="email"
              autoComplete="email"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.email ? 'border-red-300' : ''
              }`}
              {...register('email')}
              disabled={isEditMode}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">
              {errors.email.message as string}
            </p>
          )}
        </div>
        
        {/* Password - only for new students */}
        {!isEditMode && (
          <div className="sm:col-span-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              {t('password')} *
            </label>
            <div className="mt-1">
              <input
                type="password"
                id="password"
                autoComplete="new-password"
                className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                  errors.password ? 'border-red-300' : ''
                }`}
                {...register('password')}
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message as string}
              </p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {t('passwordHint')}
            </p>
          </div>
        )}
        
        {/* First Name */}
        <div className="sm:col-span-3">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            {t('firstName')} *
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="firstName"
              autoComplete="given-name"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.firstName ? 'border-red-300' : ''
              }`}
              {...register('firstName')}
            />
          </div>
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.firstName.message as string}
            </p>
          )}
        </div>
        
        {/* Last Name */}
        <div className="sm:col-span-3">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            {t('lastName')} *
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="lastName"
              autoComplete="family-name"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.lastName ? 'border-red-300' : ''
              }`}
              {...register('lastName')}
            />
          </div>
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.lastName.message as string}
            </p>
          )}
        </div>
        
        {/* Gender */}
        <div className="sm:col-span-3">
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
            {t('gender')} *
          </label>
          <div className="mt-1">
            <select
              id="gender"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.gender ? 'border-red-300' : ''
              }`}
              {...register('gender')}
            >
              <option value="MALE">{t('male')}</option>
              <option value="FEMALE">{t('female')}</option>
              <option value="OTHER">{t('other')}</option>
            </select>
          </div>
          {errors.gender && (
            <p className="mt-1 text-sm text-red-600">
              {errors.gender.message as string}
            </p>
          )}
        </div>
        
        {/* Phone */}
        <div className="sm:col-span-3">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            {t('phone')} *
          </label>
          <div className="mt-1">
            <input
              type="tel"
              id="phone"
              autoComplete="tel"
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.phone ? 'border-red-300' : ''
              }`}
              {...register('phone')}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">
              {errors.phone.message as string}
            </p>
          )}
        </div>
        
        {/* Address */}
        <div className="sm:col-span-6">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            {t('address')} *
          </label>
          <div className="mt-1">
            <textarea
              id="address"
              rows={3}
              className={`shadow-sm focus:ring-[#1a237e] focus:border-[#1a237e] block w-full sm:text-sm border-gray-300 rounded-md ${
                errors.address ? 'border-red-300' : ''
              }`}
              {...register('address')}
            />
          </div>
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">
              {errors.address.message as string}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {t('addressHint')}
          </p>
        </div>
      </div>
      
      <div className="pt-4 text-sm text-gray-500">
        {t('requiredFieldsNote')}
      </div>
    </div>
  );
};

export default PersonalInfoStep; 