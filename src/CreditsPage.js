'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { GOLD, CREAM, DIM } from './components_shared/landingSections';
import Footer from './components_shared/Footer';
import credits from './imageCredits.json';

/** Author, licence and source for every third-party photo that requires one. */
export default function CreditsPage() {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#0D0D0D', minHeight: '100vh' }}>
      <Container maxWidth="md" sx={{ pt: { xs: 14, md: 18 }, pb: 8 }}>
        <Typography component="h1" sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: { xs: '2rem', md: '2.8rem' }, color: CREAM, mb: 2 }}>
          {t('credits.title')}
        </Typography>
        <Typography sx={{ color: DIM, mb: 5 }}>{t('credits.intro')}</Typography>
        {credits.map((c) => (
          <Box key={c.file} sx={{ display: 'flex', gap: 2, py: 2, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <Box component="img" src={c.file} alt={c.title} loading="lazy" sx={{ width: 96, height: 72, objectFit: 'cover', flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Link href={c.source} target="_blank" rel="noopener" sx={{ color: CREAM, textDecorationColor: GOLD, wordBreak: 'break-word' }}>
                {c.title}
              </Link>
              <Typography sx={{ color: DIM, fontSize: '0.85rem', mt: 0.5 }}>
                {t('credits.author')}: {c.author} · {t('credits.license')}:{' '}
                {c.licenseUrl ? (
                  <Link href={c.licenseUrl} target="_blank" rel="noopener license" sx={{ color: DIM }}>{c.license}</Link>
                ) : c.license}
              </Typography>
            </Box>
          </Box>
        ))}
      </Container>
      <Footer />
    </Box>
  );
}
