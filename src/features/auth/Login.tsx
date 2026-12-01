import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { EyeIcon, EyeSlashIcon, LockClosedIcon, ExclamationTriangleIcon } from '../../components/ui/Icons';
import prisonLogo from '../../assets/images/logo.svg';

// Zod schema for login form validation
const loginSchema = z.object({
  email: z.string().email('invalidEmail'),
  password: z.string().min(6, 'minLength'),
  rememberMe: z.boolean().optional().default(false),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Form validation with React Hook Form and Zod
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  // If user is already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/dashboard';
      // Use a flag to prevent multiple redirects in rapid succession
      const timeoutId = setTimeout(() => {
        navigate(from, { replace: true });
      }, 10);
      
      return () => clearTimeout(timeoutId);
    }
  }, [isAuthenticated, navigate]);

  // Handle form submission
  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setLoginError(null);
    
    try {
      const success = await login(data);
      if (!success) {
        setLoginError(t('invalidCredentials'));
      }
    } catch (error) {
      setLoginError(t('error'));
    } finally {
      setIsLoading(false);
    }
  };

  // Handle language change
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1a237e] to-[#283593]">
      {/* Security notice banner */}
      <div className="bg-yellow-100 text-[#1a237e] py-2 px-4 text-center text-sm font-medium">
        <div className="flex items-center justify-center">
          <ExclamationTriangleIcon className="w-5 h-5 mr-2 text-yellow-600" />
          {t('securityNotice')}
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo and header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <img src={prisonLogo} alt="Federal Prison Commission" className="h-20" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">
              {t('prisonEducationSystem')}
            </h1>
            <p className="text-blue-100">
              {t('loginTagline')}
            </p>
          </div>
          
          {/* Authentication Card */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            {/* Card Header */}
            <div className="bg-[#1a237e] px-6 py-4 text-white">
              <h2 className="text-xl font-bold flex items-center">
                <LockClosedIcon className="w-5 h-5 mr-2" />
                {t('login')}
              </h2>
            </div>
            
            {/* Card Body */}
            <div className="p-6">
              {/* Error message */}
              {loginError && (
                <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <div className="flex">
                    <ExclamationTriangleIcon className="w-5 h-5 text-red-500 mr-2" />
                    <span className="text-red-700">{loginError}</span>
                  </div>
                </div>
              )}
              
              {/* Login Form */}
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Email Field */}
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('email')}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register('email')}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-[#1a237e]'
                    }`}
                    placeholder="email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {t(errors.email.message || 'invalidEmail')}
                    </p>
                  )}
                </div>
                
                {/* Password Field */}
                <div className="mb-6">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('password')}
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      {...register('password')}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                        errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-[#1a237e]'
                      }`}
                      placeholder="••••••"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:text-gray-800"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">
                      {t(errors.password.message || 'invalidPassword', { min: 6 })}
                    </p>
                  )}
                </div>
                
                {/* Remember me checkbox and forgot password */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      type="checkbox"
                      {...register('rememberMe')}
                      className="h-4 w-4 text-[#1a237e] focus:ring-[#1a237e] rounded"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-800">
                      {t('rememberMe')}
                    </label>
                  </div>
                  
                  <a href="#" className="text-sm font-medium text-[#1a237e] hover:underline">
                    {t('forgotPassword')}
                  </a>
                </div>
                
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2 px-4 bg-[#1a237e] hover:bg-[#0d1860] text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e] transition-colors"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {t('loading')}
                    </span>
                  ) : (
                    t('login')
                  )}
                </button>
              </form>
              
              {/* Language Selector */}
              <div className="mt-8 flex justify-center space-x-2">
                <button
                  onClick={() => changeLanguage('en')}
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    i18n.language === 'en' 
                      ? 'bg-[#1a237e] text-white' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => changeLanguage('am')}
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    i18n.language === 'am' 
                      ? 'bg-[#1a237e] text-white' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  አማርኛ
                </button>
                <button
                  onClick={() => changeLanguage('or')}
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    i18n.language === 'or' 
                      ? 'bg-[#1a237e] text-white' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Afaan Oromoo
                </button>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <p className="mt-6 text-center text-sm text-blue-100">
            &copy; {new Date().getFullYear()} {t('federalPrisonCommission')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login; 