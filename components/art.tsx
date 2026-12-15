import type { ReactElement } from 'react';
import type { CategorySlug } from '@/app/lib/catalog';

// placeholder art used behind a card until (or instead of) its live preview mounts
const ART: Record<CategorySlug, ReactElement> = {
  'text-animations': <span className="art-type">Aa</span>,
  animations: <span className="art-orb"><i /></span>,
  components: <span className="art-ui"><i /><i /><i /></span>,
  micro: <span className="art-pill"><i /></span>,
  backgrounds: <span className="art-wave" />,
};

export default ART;
