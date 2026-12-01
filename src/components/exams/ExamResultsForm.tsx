import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Box,
  Button,
  Card,
  Checkbox,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  HStack,
  Input,
  NumberInput,
  NumberInputField,
  Select,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Textarea,
  Th,
  Thead,
  Tr,
  useToast,
  VStack,
} from '@chakra-ui/react';
import { ExamGradingIcon, ExamResultBadge } from '../ui/ExamIcons';
import { useBatchCreateExamResultsMutation } from '../../services/api/examApi';
import { Exam, ExamResult } from '../../types/exam';

interface StudentEntry {
  studentId: string;
  registrationId: string;
  name: string;
  marks: number;
  feedback: string;
  error?: string;
}

interface ExamResultsFormProps {
  exam: Exam;
  students: { id: string; registrationId: string; firstName: string; lastName: string }[];
  onSuccess?: (results: ExamResult[]) => void;
}

const ExamResultsForm: React.FC<ExamResultsFormProps> = ({
  exam,
  students,
  onSuccess,
}) => {
  const { t } = useTranslation();
  const toast = useToast();
  const [batchCreateResults, { isLoading, error }] = useBatchCreateExamResultsMutation();

  const [searchQuery, setSearchQuery] = useState('');
  const [studentEntries, setStudentEntries] = useState<StudentEntry[]>([]);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Filter students based on search query
  const filteredStudents = students.filter(student => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    const query = searchQuery.toLowerCase();
    return (
      student.registrationId.toLowerCase().includes(query) ||
      fullName.includes(query)
    );
  });

  const addStudent = (student: { id: string; registrationId: string; firstName: string; lastName: string }) => {
    if (studentEntries.some(entry => entry.studentId === student.id)) {
      toast({
        title: t('exam.results.studentAlreadyAdded'),
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setStudentEntries([
      ...studentEntries,
      {
        studentId: student.id,
        registrationId: student.registrationId,
        name: `${student.firstName} ${student.lastName}`,
        marks: 0,
        feedback: '',
      },
    ]);
  };

  const removeStudent = (studentId: string) => {
    setStudentEntries(studentEntries.filter(entry => entry.studentId !== studentId));
  };

  const updateStudentMarks = (studentId: string, marks: number) => {
    setStudentEntries(
      studentEntries.map(entry =>
        entry.studentId === studentId
          ? { ...entry, marks, error: marks > exam.totalMarks ? t('exam.results.marksExceedTotal') : undefined }
          : entry
      )
    );
  };

  const updateStudentFeedback = (studentId: string, feedback: string) => {
    setStudentEntries(
      studentEntries.map(entry =>
        entry.studentId === studentId ? { ...entry, feedback } : entry
      )
    );
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    
    if (studentEntries.length === 0) {
      errors.students = t('exam.results.noStudentsSelected');
    }
    
    const invalidEntries = studentEntries.filter(entry => entry.marks > exam.totalMarks);
    if (invalidEntries.length > 0) {
      errors.marks = t('exam.results.someMarksExceedTotal');
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      const results = studentEntries.map(entry => ({
        studentId: entry.studentId,
        marks: entry.marks,
        feedback: entry.feedback,
      }));
      
      const response = await batchCreateResults({
        examId: exam.id,
        results,
      }).unwrap();
      
      toast({
        title: t('exam.results.saveSuccess'),
        description: t('exam.results.saveSuccessDescription', { count: response.data.recorded }),
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      // Reset form
      setStudentEntries([]);
      setFormErrors({});
      
      if (onSuccess) {
        // Note: The batch API doesn't return the created results,
        // so we can't pass them to the callback
        onSuccess([]);
      }
    } catch (err) {
      toast({
        title: t('exam.results.saveError'),
        description: t('exam.results.saveErrorDescription'),
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Card p={6} shadow="md" borderRadius="lg">
      <form onSubmit={handleSubmit}>
        <Stack spacing={6}>
          {error && (
            <Alert status="error">
              {error instanceof Error ? error.message : t('exam.results.error')}
            </Alert>
          )}
          
          <Box>
            <Heading size="md" mb={2}>{t('exam.results.examDetails')}</Heading>
            <HStack spacing={4} flexWrap="wrap">
              <Box>
                <Text fontWeight="bold">{t('exam.form.title')}:</Text>
                <Text>{exam.title}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold">{t('exam.form.type')}:</Text>
                <Text>{t(`exam.types.${exam.type.toLowerCase()}`)}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold">{t('exam.form.totalMarks')}:</Text>
                <Text>{exam.totalMarks}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold">{t('exam.form.passingMarks')}:</Text>
                <Text>{exam.passingMarks}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold">{t('exam.form.scheduledAt')}:</Text>
                <Text>{new Date(exam.scheduledAt).toLocaleString()}</Text>
              </Box>
            </HStack>
          </Box>
          
          <Box>
            <Flex justify="space-between" align="center" mb={2}>
              <Heading size="md">{t('exam.results.addStudents')}</Heading>
              <FormControl maxW="300px">
                <Input
                  placeholder={t('exam.results.searchStudents') as string}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </FormControl>
            </Flex>
            
            {filteredStudents.length > 0 ? (
              <Box maxH="200px" overflowY="auto" borderWidth="1px" borderRadius="md">
                <Table size="sm">
                  <Thead position="sticky" top={0} bg="white" zIndex={1}>
                    <Tr>
                      <Th>{t('exam.results.registrationId')}</Th>
                      <Th>{t('exam.results.name')}</Th>
                      <Th>{t('exam.results.actions')}</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {filteredStudents.map(student => (
                      <Tr key={student.id}>
                        <Td>{student.registrationId}</Td>
                        <Td>{student.firstName} {student.lastName}</Td>
                        <Td>
                          <Button
                            size="xs"
                            colorScheme="blue"
                            onClick={() => addStudent(student)}
                            isDisabled={studentEntries.some(entry => entry.studentId === student.id)}
                          >
                            {t('exam.results.add')}
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
            ) : (
              <Text color="gray.500">{t('exam.results.noStudentsFound')}</Text>
            )}
            
            {formErrors.students && (
              <Text color="red.500" mt={2}>{formErrors.students}</Text>
            )}
          </Box>
          
          <Box>
            <Heading size="md" mb={4}>{t('exam.results.enteredResults')}</Heading>
            
            {studentEntries.length > 0 ? (
              <Table size="sm" borderWidth="1px" borderRadius="md">
                <Thead bg="gray.50">
                  <Tr>
                    <Th>{t('exam.results.registrationId')}</Th>
                    <Th>{t('exam.results.name')}</Th>
                    <Th>{t('exam.results.marks')}</Th>
                    <Th>{t('exam.results.feedback')}</Th>
                    <Th>{t('exam.results.actions')}</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {studentEntries.map(entry => (
                    <Tr key={entry.studentId}>
                      <Td>{entry.registrationId}</Td>
                      <Td>{entry.name}</Td>
                      <Td>
                        <FormControl isInvalid={!!entry.error} w="120px">
                          <NumberInput
                            min={0}
                            max={exam.totalMarks}
                            value={entry.marks}
                            onChange={(_, value) => updateStudentMarks(entry.studentId, value)}
                          >
                            <NumberInputField />
                          </NumberInput>
                          {entry.error && (
                            <FormErrorMessage>{entry.error}</FormErrorMessage>
                          )}
                        </FormControl>
                      </Td>
                      <Td>
                        <Textarea
                          size="sm"
                          rows={2}
                          value={entry.feedback}
                          onChange={(e) => updateStudentFeedback(entry.studentId, e.target.value)}
                          placeholder={t('exam.results.feedbackPlaceholder') as string}
                        />
                      </Td>
                      <Td>
                        <Button
                          size="xs"
                          colorScheme="red"
                          onClick={() => removeStudent(entry.studentId)}
                        >
                          {t('exam.results.remove')}
                        </Button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            ) : (
              <Text color="gray.500">{t('exam.results.noResultsEntered')}</Text>
            )}
            
            {formErrors.marks && (
              <Text color="red.500" mt={2}>{formErrors.marks}</Text>
            )}
          </Box>
          
          <Button
            mt={4}
            colorScheme="blue"
            isLoading={isLoading}
            type="submit"
            leftIcon={<ExamGradingIcon className="w-5 h-5" />}
            isDisabled={studentEntries.length === 0}
          >
            {t('exam.results.saveResults')}
          </Button>
        </Stack>
      </form>
    </Card>
  );
};

export default ExamResultsForm; 