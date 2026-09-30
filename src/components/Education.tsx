import React from 'react'
import {
  Box, Flex, HStack, Text, VStack, Image, useColorMode,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { useTranslation } from 'react-i18next'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { terminalPalette } from '@/config/theme'

/* ── Keyframes ─────────────────────────────────────────────────── */
const blink = keyframes`0%,100%{opacity:1}50%{opacity:0}`

/** Parse **bold** markers in text */
const renderBoldText = (text: string, color: string, boldColor: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <Text as="span" key={i} fontWeight="semibold" color={boldColor}>{part.slice(2, -2)}</Text>
    }
    return <Text as="span" key={i} color={color}>{part}</Text>
  })
}

/* ── Component ─────────────────────────────────────────────────── */
const Education: React.FC = () => {
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const { t } = useTranslation()
  const { about, institutionLogos, siteOwner } = useLocalizedData()

  /* Palette (centralized) */
  const tc = terminalPalette.colors(isDark)
  const bg = isDark ? 'gray.900' : 'gray.50'
  const termBg = tc.bg
  const termText = tc.text
  const termHeader = tc.header
  const termBorder = tc.border
  const termPrompt = tc.prompt
  const termCommand = tc.command
  const termInfo = tc.info
  const termHighlight = tc.highlight
  const termSuccess = tc.success
  const termSecondary = tc.secondary
  const boldColor = isDark ? 'gray.200' : 'gray.700'
  const hoverBg = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'

  const phases = about.educationPhases ?? []

  return (
    <Box w="full" minH="100vh" bg={bg} py={8}>
      <VStack spacing={6} maxW="1400px" mx="auto" px={[2, 4, 6]}>

        {/* ── Terminal container ────────────────────────────── */}
        <Box
          w="full"
          borderRadius="md"
          fontFamily="mono"
          boxShadow={`0 0 0 1px ${termBorder}, 0 4px 16px ${isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'}`}
          overflow="hidden"
        >
          {/* ═══ Pixel RGB light bar ═══ */}
          <Flex h="3px" w="full" overflow="hidden" borderTopRadius="md">
            {(() => {
              const total = 28
              const tick = Math.floor(Date.now() / 200)
              return Array.from({ length: total }, (_, i) => {
                const colorIdx = (i + tick) % terminalPalette.rainbow.length
                const brightness = 0.6 + 0.4 * Math.abs(Math.sin((i + tick * 0.5) * 0.3))
                return <Box key={i} flex={1} h="full" bg={terminalPalette.rainbow[colorIdx]} opacity={brightness} />
              })
            })()}
          </Flex>

          {/* ═══ Title bar ═══ */}
          <Flex
            bg={termHeader} px={4} py={2}
            borderBottom={`1px solid ${termBorder}`}
            justify="space-between" align="center"
            fontSize="xs" fontWeight="medium"
          >
            <HStack spacing={3}>
              <HStack spacing={1.5}>
                <Box w="10px" h="10px" borderRadius="full" bg="#bf616a" />
                <Box w="10px" h="10px" borderRadius="full" bg="#ebcb8b" />
                <Box w="10px" h="10px" borderRadius="full" bg="#a3be8c" />
              </HStack>
              <Text>
                <Box as="span" color={tc.param}>const </Box>
                <Box as="span" color={termPrompt} fontWeight="bold">education</Box>
                <Box as="span" color={termSecondary}> = </Box>
                <Box as="span" color={tc.param}>new </Box>
                <Box as="span" color={termCommand} fontWeight="bold">Explorer</Box>
                <Box as="span" color={termSecondary}>(</Box>
                <Box as="span" color={termHighlight}>'education'</Box>
                <Box as="span" color={termSecondary}>)</Box>
              </Text>
            </HStack>
            <Text color={termHighlight}>
              {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Text>
          </Flex>

          {/* ═══ Touch bar ═══ */}
          <Flex
            bg={tc.touchBar}
            px={4} py={1}
            borderBottom={`1px solid ${termBorder}`}
            fontSize="2xs" align="center"
            justify="space-between" overflow="hidden"
          >
            <Text color={termSecondary} isTruncated>
              <Text as="span" color={termPrompt} fontWeight="bold">{siteOwner.terminalUsername}</Text>
              <Text as="span" color={tc.border}> · </Text>
              <Text as="span" color={termHighlight}>{phases.length}</Text>
              <Text as="span"> {t('education.programs')} </Text>
            </Text>
            <Text color={termCommand} flexShrink={0}>~/education</Text>
          </Flex>

          {/* ── Education list ──────────────────────────────── */}
          <Box bg={termBg} color={termText}>
            {phases.map((phase, index) => {
              const isCurrent = /present|至今/i.test(phase.period)
              const logo = institutionLogos[phase.org]
              return (
                <Box
                  key={index}
                  borderBottom={`1px solid ${isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`}
                  _hover={{ bg: hoverBg }}
                  transition="background 0.15s"
                >
                  <Flex px={[3, 5]} py={4} gap={3} align="start">
                    {/* Logo */}
                    <Box flexShrink={0} mt="2px">
                      {logo ? (
                        <Image
                          src={logo}
                          alt=""
                          w="36px" h="36px"
                          borderRadius="md"
                          objectFit="contain"
                          fallback={
                            <Flex
                              w="36px" h="36px" borderRadius="md"
                              bg={`${termCommand}18`} color={termCommand}
                              align="center" justify="center"
                              fontSize="sm" fontWeight="bold"
                            >
                              {phase.org.charAt(0)}
                            </Flex>
                          }
                        />
                      ) : (
                        <Flex
                          w="36px" h="36px" borderRadius="md"
                          bg={`${termCommand}18`} color={termCommand}
                          align="center" justify="center"
                          fontSize="sm" fontWeight="bold"
                        >
                          {phase.org.charAt(0)}
                        </Flex>
                      )}
                    </Box>

                    {/* Content */}
                    <Box flex="1" minW={0}>
                      <Flex align="center" gap={2} flexWrap="wrap" mb={0.5}>
                        <Text fontSize="sm" fontWeight="semibold" color={termText}>
                          {phase.title}
                        </Text>
                        {isCurrent && (
                          <Box w="6px" h="6px" borderRadius="full" bg={termSuccess} flexShrink={0} />
                        )}
                      </Flex>
                      <Flex align="center" gap={1} flexWrap="wrap" fontSize="xs" mb={2}>
                        <Text color={termCommand}>{phase.org}</Text>
                        <Text color={termSecondary}>· {phase.period}</Text>
                      </Flex>
                      <Text fontSize="xs" lineHeight="1.6" mb={2}>
                        {renderBoldText(phase.description, termSecondary, boldColor)}
                      </Text>
                      {phase.tags && (
                        <HStack spacing={1.5} flexWrap="wrap">
                          {phase.tags.map(tag => (
                            <Text
                              key={tag}
                              fontSize="2xs" fontFamily="mono"
                              color={termInfo}
                              px={1.5} py={0.5}
                              bg={`${termInfo}12`}
                              borderRadius="sm"
                            >
                              {tag}
                            </Text>
                          ))}
                        </HStack>
                      )}
                    </Box>
                  </Flex>
                </Box>
              )
            })}

            {phases.length === 0 && (
              <Box px={5} py={8} textAlign="center">
                <Text color={termSecondary} fontSize="sm">{t('education.noPrograms')}</Text>
              </Box>
            )}
          </Box>

          {/* ═══ Command line (decorative) ═══ */}
          <Flex
            px={[3, 5]} py={2}
            bg={termHeader}
            borderTop={`1px solid ${termBorder}`}
            align="center" fontSize="xs"
          >
            <Text color={termPrompt} mr={2} fontFamily="mono" flexShrink={0}>$</Text>
            <Text color={termSecondary} fontFamily="mono" flex="1">cat education.txt</Text>
            <Box
              h="12px" w="6px" bg={termPrompt} ml={1}
              sx={{ animation: `${blink} 1s step-end infinite` }}
            />
          </Flex>
        </Box>

      </VStack>
    </Box>
  )
}

export default Education
