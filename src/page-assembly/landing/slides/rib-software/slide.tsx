import { slide } from '@/episodes/components/slide-master/slide';
import { CASE_NOTES, CaseStudy, phasesOf } from '../../parts/case-study';
import de from './i18n/de.json';
import en from './i18n/en.json';

export const ribSoftware = slide({
  slug: 'rib-software',
  messages: { en, de },
  notes: CASE_NOTES,
  captionNote: 'evidence',
  content: ({ t, target, Marker }) => (
    <CaseStudy
      story="rib"
      metric={t('metric')}
      unit={t('unit')}
      metricTarget={target('metric')}
      phases={phasesOf((phase) => ({
        label: t(`phases.${phase}.label`),
        title: t(`phases.${phase}.title`),
        caption: t(`phases.${phase}.caption`),
        target: target(phase),
        marker: <Marker note={phase} placement="beside" />,
      }))}
      scope={{ label: t('scope'), text: t('scopeNote') }}
      schematic={t('schematic')}
    />
  ),
});
