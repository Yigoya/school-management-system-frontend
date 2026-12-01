import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { format, parseISO } from 'date-fns';
import { 
  Alert,
  Button,
  Card,
  Checkbox,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Select,
  Stack,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { Exam, ExamType } from '../../types/exam';
import { 
  useCreateExamMutation, 
  useUpdateExamMutation 
} from '../../services/api/examApi';

interface ExamFormProps {
  exam?: Exam;
  courses: { id: string; code: string; name: { [key: string]: string } }[];
  teachers: { id: string; employeeId: string; name: string }[];
  onSuccess?: (exam: Exam) => void;
}

const ExamForm: React.FC<ExamFormProps> = ({ 
  exam, 
  courses,
  teachers,
  onSuccess 
}) => {
  const { t, i18n } = useTranslation();
  const toast = useToast();
  const [createExam, { isLoading: isCreating, error: createError }] = useCreateExamMutation();
  const [updateExam, { isLoading: isUpdating, error: updateError }] = useUpdateExamMutation();
  const isLoading = isCreating || isUpdating;
  const error = createError || updateError;

  const { 
    control, 
    handleSubmit, 
    formState: { errors },
    reset 
  } = useForm<Exam>({
    defaultValues: exam ? {
      ...exam,
      scheduledAt: exam.scheduledAt ? format(parseISO(exam.scheduledAt), "yyyy-MM-dd'T'HH:mm") : '',
    } : {
      title: '',
      description: '',
      type: ExamType.WRITTEN,
      totalMarks: 100,
      passingMarks: 60,
      duration: 120,
      scheduledAt: '',
      instructions: '',
      courseId: '',
      invigilatorId: '',
    }
  });

  useEffect(() => {
    if (exam) {
      reset({
        ...exam,
        scheduledAt: exam.scheduledAt ? format(parseISO(exam.scheduledAt), "yyyy-MM-dd'T'HH:mm") : '',
      });
    }
  }, [exam, reset]);

  const onSubmit = async (data: any) => {
    try {
      let response;
      if (exam?.id) {
        response = await updateExam({ id: exam.id, data }).unwrap();
      } else {
        response = await createExam(data).unwrap();
      }
      
      toast({
        title: t('exam.form.success'),
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      if (onSuccess) {
        onSuccess(response.data);
      }
    } catch (err) {
      toast({
        title: t('exam.form.error'),
        description: t('exam.form.errorDescription'),
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Card p={6} shadow="md" borderRadius="lg">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={4}>
          {error && (
            <Alert status="error">
              {error instanceof Error ? error.message : t('exam.form.error')}
            </Alert>
          )}
          
          <FormControl isInvalid={!!errors.title}>
            <FormLabel>{t('exam.form.title')}</FormLabel>
            <Controller
              name="title"
              control={control}
              rules={{ required: t('exam.form.titleRequired') as string }}
              render={({ field }) => <Input {...field} />}
            />
            <FormErrorMessage>{errors.title?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('exam.form.description')}</FormLabel>
            <Controller
              name="description"
              control={control}
              render={({ field }) => <Textarea {...field} />}
            />
          </FormControl>
          
          <FormControl isInvalid={!!errors.type}>
            <FormLabel>{t('exam.form.type')}</FormLabel>
            <Controller
              name="type"
              control={control}
              rules={{ required: t('exam.form.typeRequired') as string }}
              render={({ field }) => (
                <Select {...field}>
                  <option value={ExamType.WRITTEN}>{t('exam.types.written')}</option>
                  <option value={ExamType.ORAL}>{t('exam.types.oral')}</option>
                  <option value={ExamType.PRACTICAL}>{t('exam.types.practical')}</option>
                  <option value={ExamType.MULTIPLE_CHOICE}>{t('exam.types.multipleChoice')}</option>
                  <option value={ExamType.MIXED}>{t('exam.types.mixed')}</option>
                </Select>
              )}
            />
            <FormErrorMessage>{errors.type?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl isInvalid={!!errors.totalMarks}>
            <FormLabel>{t('exam.form.totalMarks')}</FormLabel>
            <Controller
              name="totalMarks"
              control={control}
              rules={{ 
                required: t('exam.form.totalMarksRequired') as string,
                min: { value: 1, message: t('exam.form.totalMarksMin') as string }
              }}
              render={({ field }) => (
                <NumberInput min={1} max={1000} {...field}>
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              )}
            />
            <FormErrorMessage>{errors.totalMarks?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl isInvalid={!!errors.passingMarks}>
            <FormLabel>{t('exam.form.passingMarks')}</FormLabel>
            <Controller
              name="passingMarks"
              control={control}
              rules={{ 
                required: t('exam.form.passingMarksRequired') as string,
                min: { value: 1, message: t('exam.form.passingMarksMin') as string },
                validate: (value) => value <= 100 || t('exam.form.passingMarksMax') as string
              }}
              render={({ field }) => (
                <NumberInput min={1} max={1000} {...field}>
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              )}
            />
            <FormErrorMessage>{errors.passingMarks?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('exam.form.duration')}</FormLabel>
            <Controller
              name="duration"
              control={control}
              render={({ field }) => (
                <NumberInput min={0} max={480} {...field}>
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              )}
            />
          </FormControl>
          
          <FormControl isInvalid={!!errors.scheduledAt}>
            <FormLabel>{t('exam.form.scheduledAt')}</FormLabel>
            <Controller
              name="scheduledAt"
              control={control}
              rules={{ required: t('exam.form.scheduledAtRequired') as string }}
              render={({ field }) => <Input type="datetime-local" {...field} />}
            />
            <FormErrorMessage>{errors.scheduledAt?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('exam.form.instructions')}</FormLabel>
            <Controller
              name="instructions"
              control={control}
              render={({ field }) => <Textarea {...field} />}
            />
          </FormControl>
          
          <FormControl isInvalid={!!errors.courseId}>
            <FormLabel>{t('exam.form.course')}</FormLabel>
            <Controller
              name="courseId"
              control={control}
              rules={{ required: t('exam.form.courseRequired') as string }}
              render={({ field }) => (
                <Select {...field} placeholder={t('exam.form.selectCourse')}>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.code} - {course.name[i18n.language] || course.name['ENGLISH']}
                    </option>
                  ))}
                </Select>
              )}
            />
            <FormErrorMessage>{errors.courseId?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('exam.form.invigilator')}</FormLabel>
            <Controller
              name="invigilatorId"
              control={control}
              render={({ field }) => (
                <Select {...field} placeholder={t('exam.form.selectInvigilator')}>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.employeeId} - {teacher.name}
                    </option>
                  ))}
                </Select>
              )}
            />
          </FormControl>
          
          <Button
            mt={4}
            colorScheme="blue"
            isLoading={isLoading}
            type="submit"
          >
            {exam ? t('exam.form.update') : t('exam.form.create')}
          </Button>
        </Stack>
      </form>
    </Card>
  );
};

export default ExamForm; 