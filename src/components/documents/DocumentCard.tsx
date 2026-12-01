import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  Flex,
  Heading,
  HStack,
  Icon,
  IconButton,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Tag,
  Text,
  Tooltip,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { FiMoreVertical, FiEdit2, FiTrash2, FiExternalLink } from 'react-icons/fi';
import {
  DocumentDownloadIcon,
  DocumentIcon,
  DocumentSearchIcon,
  DocumentSecureIcon,
  DocumentTypeIcon,
} from '../ui/DocumentIcons';
import { Document } from '../../types/document';
import { getDocumentDownloadUrl, useDeleteDocumentMutation } from '../../services/api/documentApi';
import { format, formatDistance } from 'date-fns';

interface DocumentCardProps {
  document: Document;
  onEdit?: (document: Document) => void;
  onDelete?: (documentId: string) => void;
  onView?: (document: Document) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  onEdit,
  onDelete,
  onView,
}) => {
  const { t } = useTranslation();
  const toast = useToast();
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

  const handleDownload = () => {
    // Create a link to download the file
    const downloadUrl = getDocumentDownloadUrl(document.id);
    window.open(downloadUrl, '_blank');
  };

  const handleDelete = async () => {
    try {
      await deleteDocument(document.id).unwrap();
      
      toast({
        title: t('document.delete.success'),
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      if (onDelete) {
        onDelete(document.id);
      }
    } catch (err) {
      toast({
        title: t('document.delete.error'),
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handleView = () => {
    if (onView) {
      onView(document);
    } else {
      // If no view handler provided, just try to open the document
      window.open(document.fileUrl, '_blank');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = () => {
    // Check if document is secure (not public)
    if (!document.isPublic) {
      return <DocumentSecureIcon className="w-6 h-6 text-red-500" />;
    }
    return <DocumentIcon className="w-6 h-6" />;
  };

  return (
    <Card
      direction={{ base: 'column', md: 'row' }}
      overflow="hidden"
      variant="outline"
      shadow="sm"
      _hover={{ shadow: 'md' }}
      transition="all 0.3s"
    >
      <Flex 
        justify="center" 
        align="center" 
        bg="gray.50" 
        p={4} 
        minW={{ base: '100%', md: '120px' }}
        maxW={{ base: '100%', md: '120px' }}
      >
        <DocumentTypeIcon fileType={document.fileType} size="md" />
      </Flex>
      
      <Stack w="100%">
        <CardBody py={3}>
          <Flex justify="space-between" align="flex-start">
            <Box>
              <Heading size="sm" mb={1}>
                {document.title}
              </Heading>
              
              <HStack mb={2} color="gray.600" fontSize="xs">
                <Box display="flex" alignItems="center">
                  {getFileIcon()}
                  <Text ml={1}>
                    {formatFileSize(document.fileSize)}
                  </Text>
                </Box>
                <Text>•</Text>
                <Text>
                  {format(new Date(document.createdAt), 'MMM d, yyyy')}
                </Text>
                <Text>•</Text>
                <Tooltip label={format(new Date(document.createdAt), 'PPpp')}>
                  <Text>
                    {formatDistance(new Date(document.createdAt), new Date(), { addSuffix: true })}
                  </Text>
                </Tooltip>
              </HStack>
              
              {document.description && (
                <Text fontSize="sm" color="gray.600" noOfLines={2} mb={2}>
                  {document.description}
                </Text>
              )}
              
              <Stack direction="row" flexWrap="wrap">
                {document.tags.map((tag, index) => (
                  <Tag key={index} size="sm" colorScheme="blue" borderRadius="full">
                    {tag}
                  </Tag>
                ))}
                {document.isPublic ? (
                  <Tag size="sm" colorScheme="green" borderRadius="full">
                    {t('document.public')}
                  </Tag>
                ) : (
                  <Tag size="sm" colorScheme="red" borderRadius="full">
                    {t('document.private')}
                  </Tag>
                )}
              </Stack>
            </Box>
            
            <Menu placement="bottom-end">
              <MenuButton 
                as={IconButton}
                aria-label="Options"
                icon={<FiMoreVertical />}
                variant="ghost"
                size="sm"
              />
              <MenuList>
                <MenuItem 
                  icon={<Icon as={FiExternalLink} />} 
                  onClick={handleView}
                >
                  {t('document.actions.view')}
                </MenuItem>
                <MenuItem 
                  icon={<DocumentDownloadIcon className="w-4 h-4" />} 
                  onClick={handleDownload}
                >
                  {t('document.actions.download')}
                </MenuItem>
                {onEdit && (
                  <MenuItem 
                    icon={<Icon as={FiEdit2} />} 
                    onClick={() => onEdit(document)}
                  >
                    {t('document.actions.edit')}
                  </MenuItem>
                )}
                {onDelete && (
                  <MenuItem 
                    icon={<Icon as={FiTrash2} />} 
                    onClick={handleDelete}
                    isDisabled={isDeleting}
                    color="red.500"
                  >
                    {t('document.actions.delete')}
                  </MenuItem>
                )}
              </MenuList>
            </Menu>
          </Flex>
        </CardBody>

        <CardFooter pt={0} pb={3}>
          <Flex justify="space-between" width="100%" alignItems="center">
            <Box fontSize="xs" color="gray.600">
              {document.course && (
                <Text>
                  <strong>{t('document.course')}:</strong> {document.course.code}
                </Text>
              )}
              {document.uploader && (
                <Text>
                  <strong>{t('document.uploadedBy')}:</strong> {document.uploader.user.profile.firstName} {document.uploader.user.profile.lastName}
                </Text>
              )}
            </Box>
            
            <Button
              size="sm"
              leftIcon={<DocumentDownloadIcon className="w-4 h-4" />}
              colorScheme="blue"
              variant="outline"
              onClick={handleDownload}
            >
              {t('document.actions.download')}
            </Button>
          </Flex>
        </CardFooter>
      </Stack>
    </Card>
  );
};

export default DocumentCard;