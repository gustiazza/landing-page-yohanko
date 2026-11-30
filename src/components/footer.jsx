import { useLang } from "../i18n/useLang";
import { company } from "../config";

function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[#071a2f] py-8 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center bg-white">
            <img src="/images/brand/logo-mark.png" alt="" className="h-6 w-auto" />
          </span>
          <div>
            <p className="font-semibold text-white">{company.name}</p>
            <p className="text-sm">{t.footer.tagline}</p>
          </div>
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} {company.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
