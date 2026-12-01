import React, { useState, useRef } from 'react';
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
  Input,
  Select,
  Stack,
  Tag,
  TagCloseButton,
  TagLabel,
  Text,
  Textarea,
  useToast,
  VStack,
  HStack,
} from '@chakra-ui/react';
import { DocumentUploadIcon } from '../ui/DocumentIcons';
import { useUploadDocumentMutation } from '../../services/api/documentApi';
import { createDocumentFormData } from '../../services/api/documentApi';
import { Document } from '../../types/document';

interface DocumentUploadFormProps {
  courses: { id: string; code: string; name: { [key: string]: string } }[];
  students?: { id: string; registrationId: string; name: string }[];
  onSuccess?: (document: Document) => void;
}

const DocumentUploadForm: React.FC<DocumentUploadFormProps> = ({
  courses,
  students,
  onSuccess,
}) => {
  const { t, i18n } = useTranslation();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadDocument, { isLoading, error }] = useUploadDocumentMutation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isPublic, setIsPublic] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [courseId, setCourseId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    
    if (!title.trim()) {
      errors.title = t('document.form.titleRequired');
    }
    
    if (!file) {
      errors.file = t('document.form.fileRequired');
    }
    
    if (!courseId) {
      errors.courseId = t('document.form.courseRequired');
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
      const formData = createDocumentFormData({
        title,
        description,
        file: file!,
        isPublic,
        tags,
        courseId,
        studentId: studentId || undefined,
      });
      
      const response = await uploadDocument(formData).unwrap();
      
      toast({
        title: t('document.form.uploadSuccess'),
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      // Reset form
      setTitle('');
      setDescription('');
      setFile(null);
      setIsPublic(false);
      setTags([]);
      setTagInput('');
      setCourseId('');
      setStudentId('');
      setFormErrors({});
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      if (onSuccess) {
        onSuccess(response.data);
      }
    } catch (err) {
      toast({
        title: t('document.form.uploadError'),
        description: t('document.form.uploadErrorDescription'),
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Card p={6} shadow="md" borderRadius="lg">
      <form onSubmit={handleSubmit}>
        <Stack spacing={4}>
          {error && (
            <Alert status="error">
              {error instanceof Error ? error.message : t('document.form.uploadError')}
            </Alert>
          )}
          
          <FormControl isInvalid={!!formErrors.title}>
            <FormLabel>{t('document.form.title')}</FormLabel>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('document.form.titlePlaceholder') as string}
            />
            {formErrors.title && (
              <FormErrorMessage>{formErrors.title}</FormErrorMessage>
            )}
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('document.form.description')}</FormLabel>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('document.form.descriptionPlaceholder') as string}
            />
          </FormControl>
          
          <FormControl isInvalid={!!formErrors.file}>
            <FormLabel>{t('document.form.file')}</FormLabel>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <Flex 
              border="2px dashed" 
              borderColor={file ? "green.500" : "gray.200"}
              borderRadius="md" 
              p={4} 
              alignItems="center" 
              justifyContent="center"
              flexDirection="column"
              cursor="pointer"
              onClick={triggerFileInput}
              bg={file ? "green.50" : "gray.50"}
              transition="all 0.3s"
              _hover={{ bg: file ? "green.100" : "gray.100" }}
            >
              <DocumentUploadIcon className="w-10 h-10 mb-2" />
              {file ? (
                <VStack spacing={1}>
                  <Text fontWeight="bold">{t('document.form.fileSelected')}</Text>
                  <Text fontSize="sm">{file.name}</Text>
                  <Text fontSize="xs" color="gray.500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </Text>
                </VStack>
              ) : (
                <Text>{t('document.form.dragOrClick')}</Text>
              )}
            </Flex>
            {formErrors.file && (
              <FormErrorMessage>{formErrors.file}</FormErrorMessage>
            )}
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('document.form.visibility')}</FormLabel>
            <Checkbox
              isChecked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            >
              {t('document.form.isPublic')}
            </Checkbox>
          </FormControl>
          
          <FormControl>
            <FormLabel>{t('document.form.tags')}</FormLabel>
            <HStack mb={2}>
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder={t('document.form.tagsPlaceholder') as string}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <Button size="sm" onClick={handleAddTag} colorScheme="blue">
                {t('document.form.addTag')}
              </Button>
            </HStack>
            <Flex flexWrap="wrap" gap={2}>
              {tags.map((tag, index) => (
                <Tag
                  key={index}
                  size="md"
                  borderRadius="full"
                  variant="solid"
                  colorScheme="blue"
                >
                  <TagLabel>{tag}</TagLabel>
                  <TagCloseButton onClick={() => handleRemoveTag(tag)} />
                </Tag>
              ))}
            </Flex>
          </FormControl>
          
          <FormControl isInvalid={!!formErrors.courseId}>
            <FormLabel>{t('document.form.course')}</FormLabel>
            <Select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              placeholder={t('document.form.selectCourse') as string}
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} - {course.name[i18n.language] || course.name['ENGLISH']}
                </option>
              ))}
            </Select>
            {formErrors.courseId && (
              <FormErrorMessage>{formErrors.courseId}</FormErrorMessage>
            )}
          </FormControl>
          
          {students && (
            <FormControl>
              <FormLabel>{t('document.form.student')}</FormLabel>
              <Select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder={t('document.form.selectStudent') as string}
              >
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.registrationId} - {student.name}
                  </option>
                ))}
              </Select>
            </FormControl>
          )}
          
          <Button
            mt={4}
            colorScheme="blue"
            isLoading={isLoading}
            type="submit"
            leftIcon={<DocumentUploadIcon className="w-5 h-5" />}
          >
            {t('document.form.upload')}
          </Button>
        </Stack>
      </form>
    </Card>
  );
};

export default DocumentUploadForm; 