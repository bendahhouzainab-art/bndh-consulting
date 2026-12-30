import '../../women.css';
import WomenFooter from './WomenFooter';
import { WOMEN_FONTS } from './womenFonts';
import WomenHeader from './WomenHeader';
import { WOMEN_LINKS } from './womenNav';

/** Fonts, header and footer shared by every page of the women in sport platform. */
export default function WomenShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`hwi ${WOMEN_FONTS}`}>
      <WomenHeader links={WOMEN_LINKS} />
      <main>{children}</main>
      <WomenFooter />
    </div>
  );
}
