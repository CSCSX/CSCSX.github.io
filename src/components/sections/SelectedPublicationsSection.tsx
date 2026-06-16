import { Badge, Box, Container, VStack, HStack, Text, Heading, Flex, Link,
  Image, Collapse, useDisclosure, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton,
  useColorMode, useColorModeValue } from '@chakra-ui/react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { selectedPublicationIds } from '@/site.config'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import DynamicIcon from '../DynamicIcon'
import { getPublicationBadgeStyle, sortPublicationBadges } from '@/utils/publicationBadges'

const getCleanAuthor = (author: string) => author.replace(/\*/g, '').trim()

const getPublicationTime = (pub: any) => {
  const date = pub.sortDate || pub.conferenceDate || pub.presentationDate || pub.acceptedDate || pub.publicationDate
  if (date) {
    const parsed = Date.parse(date)
    if (!Number.isNaN(parsed)) return parsed
  }
  return new Date(`${pub.year ?? 0}-12-31`).getTime()
}

const PubLink = ({ href, icon, label }: { href: string; icon: string; label: string }) => (
  <Link href={href} isExternal _hover={{ textDecoration: 'none' }}>
    <HStack
      spacing={1.5} px={2.5} py={1} borderRadius="sm" border="1px solid"
      borderColor={useColorModeValue('gray.200', 'gray.600')}
      color={useColorModeValue('gray.600', 'gray.400')}
      fontSize="xs" fontFamily="mono" transition="all 0.15s"
      _hover={{ borderColor: 'cyan.400', color: 'cyan.400', bg: useColorModeValue('gray.50', 'whiteAlpha.50') }}
    >
      <DynamicIcon name={icon} boxSize={3} />
      <Text>{label}</Text>
    </HStack>
  </Link>
)

const PublicationBadge = ({ label, kind }: { label: string; kind: 'venue' | 'venueType' | 'special' }) => {
  const { colorMode } = useColorMode()
  return <Badge {...getPublicationBadgeStyle(label, kind, colorMode === 'dark')}>{label}</Badge>
}

const PublicationCard = ({ pub }: { pub: any }) => {
  const { t } = useTranslation()
  const { siteOwner } = useLocalizedData()
  const { isOpen: isAbstractOpen, onToggle: onToggleAbstract } = useDisclosure()
  const { isOpen: isImageOpen, onOpen: onImageOpen, onClose: onImageClose } = useDisclosure()
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const ownerNames = siteOwner.name.authorVariants as readonly string[]
  const isOwnerAuthor = (author: string) => ownerNames.includes(getCleanAuthor(author))

  return (
    <Box p={[4, 5, 6]} bg={useColorModeValue('white', 'gray.800')} borderRadius="md" border="1px solid" borderColor={borderColor} transition="all 0.2s" _hover={{ borderColor: useColorModeValue('cyan.300', 'cyan.600') }}>
      <Flex direction={["column", "column", "row"]} gap={[4, 4, 6]} align="stretch">
        {pub.featuredImage && (
          <Box flexShrink={0} w={["full", "full", "300px"]} minH={["200px", "220px", "auto"]}
            role="button" tabIndex={0} onClick={onImageOpen}
            onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onImageOpen() } }}
            cursor="zoom-in" overflow="hidden" borderRadius="sm"
          >
            <Image src={pub.featuredImage} alt={pub.title} w="full" h="full" objectFit="contain" bg={useColorModeValue('gray.50', 'gray.900')} p={1} transition="transform 0.3s" _hover={{ transform: 'scale(1.03)' }} />
          </Box>
        )}
        <VStack align="start" spacing={2.5} flex={1} justify="center">
          <HStack spacing={2} flexWrap="wrap" align="center">
            <Box h="2px" w="16px" bg="cyan.400" borderRadius="full" />
            <PublicationBadge
              label={pub.venue && String(pub.year) && pub.venue.includes(String(pub.year)) ? pub.venue : `${pub.venue} ${pub.year}`}
              kind="venue"
            />
            {pub.venueType && <PublicationBadge label={String(pub.venueType).toUpperCase()} kind="venueType" />}
          </HStack>
          {(pub.publicationDate || pub.acceptedDate || pub.presentationDate || pub.conferenceDate) && (
            <HStack spacing={2} flexWrap="wrap">
              {pub.publicationDate && (
                <Text fontSize="2xs" color={useColorModeValue('gray.500', 'gray.400')} fontFamily="mono">
                  Published: {pub.publicationDate}
                </Text>
              )}
              {pub.acceptedDate && (
                <Text fontSize="2xs" color={useColorModeValue('green.600', 'green.300')} fontFamily="mono">
                  Accepted: {pub.acceptedDate}
                </Text>
              )}
              {pub.presentationDate && (
                <Text fontSize="2xs" color={useColorModeValue('purple.600', 'purple.300')} fontFamily="mono">
                  Presentation: {pub.presentationDate}
                </Text>
              )}
              {pub.conferenceDate && (
                <Text fontSize="2xs" color={useColorModeValue('purple.600', 'purple.300')} fontFamily="mono">
                  Conference: {pub.conferenceDate}
                </Text>
              )}
            </HStack>
          )}
          <Heading size="sm" lineHeight="tall" fontWeight="semibold" color={useColorModeValue('gray.800', 'gray.100')}>{pub.title}</Heading>
          <VStack align="start" spacing={1.5} w="full">
            <Text fontSize="xs" color={useColorModeValue('gray.500', 'gray.400')} lineHeight="base" noOfLines={2}>
              {pub.authors.map((author: string, idx: number) => {
                const cleanAuthor = getCleanAuthor(author)
                const isOwner = isOwnerAuthor(author)
                const isCoFirst = pub.isCoFirst && pub.coFirstAuthors?.includes(cleanAuthor)
                return (
                  <Text as="span" key={idx} fontWeight={isOwner || isCoFirst ? 'bold' : 'normal'} color={isOwner ? 'cyan.400' : isCoFirst ? useColorModeValue('gray.700', 'gray.200') : undefined}>
                    {cleanAuthor}{isCoFirst && <Text as="sup" fontSize="2xs" color="cyan.400">*</Text>}{idx < pub.authors.length - 1 && ', '}
                  </Text>
                )
              })}
            </Text>
            {pub.specialBadges && pub.specialBadges.length > 0 && (
              <HStack spacing={1.5} flexWrap="wrap">
                {sortPublicationBadges(pub.specialBadges).map((badge: string) => (
                  <PublicationBadge key={badge} label={badge} kind="special" />
                ))}
                {pub.isCoFirst && <Text fontSize="2xs" color={useColorModeValue('gray.400', 'gray.500')} fontStyle="italic">{t('about.equalContribution')}</Text>}
              </HStack>
            )}
          </VStack>
          <Box w="full" h="1px" bg={useColorModeValue('gray.100', 'gray.700')} />
          <HStack spacing={1.5} flexWrap="wrap">
            {pub.links.paper && <PubLink href={pub.links.paper} icon="FaFileAlt" label={t('about.paper')} />}
            {pub.links.arxiv && <PubLink href={pub.links.arxiv} icon="SiArxiv" label={t('about.arXiv')} />}
            {pub.links.projectPage && <PubLink href={pub.links.projectPage} icon="FaGlobe" label={t('about.project')} />}
            {pub.links.code && <PubLink href={pub.links.code} icon="FaGithub" label={t('about.code')} />}
            {pub.links.demo && <PubLink href={pub.links.demo} icon="FaPlay" label={t('about.demo')} />}
            {pub.links.dataset && <PubLink href={pub.links.dataset} icon="FaDatabase" label={t('about.dataset')} />}
            {pub.abstract && (
              <HStack as="button" spacing={1.5} px={2.5} py={1} borderRadius="sm" border="1px solid"
                borderColor={isAbstractOpen ? useColorModeValue('cyan.300', 'cyan.600') : borderColor}
                color={isAbstractOpen ? 'cyan.400' : useColorModeValue('gray.600', 'gray.400')}
                fontSize="xs" fontFamily="mono" transition="all 0.15s" _hover={{ borderColor: 'cyan.400', color: 'cyan.400' }}
                onClick={onToggleAbstract}
              >
                <DynamicIcon name="FaChevronRight" boxSize={2.5} style={{ transform: isAbstractOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }} />
                <Text>{t('about.abstract')}</Text>
              </HStack>
            )}
          </HStack>
        </VStack>
      </Flex>
      {pub.abstract && (
        <Collapse in={isAbstractOpen} animateOpacity>
          <Box mt={4} p={4} bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="md" borderLeft="2px solid" borderLeftColor="cyan.400">
            <Text fontSize={["xs", "sm"]} lineHeight="tall" color={useColorModeValue('gray.600', 'gray.400')}>{pub.abstract}</Text>
            {pub.keywords && (
              <HStack mt={3} spacing={1.5} flexWrap="wrap">
                {pub.keywords.map((keyword: string) => (
                  <Text key={keyword} fontSize="2xs" fontFamily="mono" color={useColorModeValue('gray.500', 'gray.500')} px={1.5} py={0.5} bg={useColorModeValue('gray.100', 'gray.800')} borderRadius="sm">{keyword}</Text>
                ))}
              </HStack>
            )}
          </Box>
        </Collapse>
      )}
      <Modal isOpen={isImageOpen} onClose={onImageClose} size="4xl" isCentered>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none">
          <ModalCloseButton color={useColorModeValue('gray.700', 'gray.200')} />
          <ModalBody p={0} display="flex" alignItems="center" justifyContent="center">
            <Image src={pub.featuredImage} alt={`${pub.title} large preview`} maxH="80vh" maxW="90vw" objectFit="contain" borderRadius="lg" bg={useColorModeValue('white', 'gray.900')} p={4} />
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  )
}

const SelectedPublicationsSection: React.FC = () => {
  const { t } = useTranslation()
  const { publications } = useLocalizedData()

  const selectedPubs = useMemo(
    () => publications
      .filter((pub) => selectedPublicationIds.has(pub.id))
      .sort((a, b) => getPublicationTime(b) - getPublicationTime(a)),
    [publications]
  )

  if (selectedPubs.length === 0) return null

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <Flex align="center" gap={3} mb={[3, 4]}>
          <Box h="2px" w="20px" bg="cyan.400" borderRadius="full" flexShrink={0} />
          <Heading size="md" fontWeight="semibold">{t('about.selectedPublications')}</Heading>
          <Box flex="1" h="1px" bg={useColorModeValue('gray.200', 'gray.700')} />
        </Flex>
        <VStack spacing={[4, 5, 6]} align="stretch">
          {selectedPubs.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} />
          ))}
          <Box textAlign="center" pt={2}>
            <Link href="/publications" _hover={{ textDecoration: 'none' }}>
              <HStack spacing={2} justify="center" color={useColorModeValue('gray.500', 'gray.400')} fontSize="sm" fontFamily="mono" transition="all 0.15s" _hover={{ color: 'cyan.400' }}>
                <Text>{t('about.viewAllPublications')}</Text>
                <Text>→</Text>
              </HStack>
            </Link>
          </Box>
        </VStack>
      </Container>
    </Box>
  )
}

export default SelectedPublicationsSection
