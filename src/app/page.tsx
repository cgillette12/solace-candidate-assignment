"use client";
import { useEffect, useMemo, useState } from "react";
import { Advocate } from "./types";
import { fetchAdvocates } from "./apiHelpers";
import copyText  from "./copyText";


export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>("");

  useEffect(() => {
    (async () => {
      const list = await fetchAdvocates(); // fetch advocates from api knowing that it return Advocates[]
      setAdvocates(list);
    })();
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(id);
  }, [searchTerm]);


  const filteredAdvocates = useMemo(() => {
    const term = debouncedSearchTerm.trim().toLocaleLowerCase();
    if (term.length > 0) {
      return advocates.filter((advocate) => {
        return (
          advocate.firstName.toLocaleLowerCase().includes(term) ||
          advocate.lastName.toLocaleLowerCase().includes(term) ||
          advocate.city.toLocaleLowerCase().includes(term) ||
          advocate.degree.toLocaleLowerCase().includes(term) ||
          advocate.specialties.some((s) => s.toLocaleLowerCase().includes(term))
        );
      });
    }

    return advocates;
  }, [advocates, debouncedSearchTerm]);


  const onClick = () => {
    setSearchTerm("");
    setDebouncedSearchTerm("");
  };

  const renderCards = () => {
    return filteredAdvocates.map((advocate) => {
      const initials = `${advocate.firstName.charAt(0) || ""}${advocate.lastName.charAt(0) || ""}`.toUpperCase();
      const specialtiesPreview = advocate.specialties.slice(0,advocate.specialties.length -1 ).join(", ");

      return (
        <article
          key={advocate.id}
          className="bg-white rounded-lg shadow-md p-6 border border-slate-100"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-xl font-semibold text-slate-700">
              {initials}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-serif text-slate-900">{advocate.firstName} {advocate.lastName.charAt(0)}.</h2>
              <p className="text-sm text-slate-500">{advocate.yearsOfExperience} {copyText.homePageYearsOfExp}</p>
            </div>
          </div>

          <hr className="my-4 border-slate-200" />

          <p className="text-slate-800 mb-4">{advocate.city} · {advocate.degree}</p>

          <p className="text-sm text-slate-600 mb-4">{specialtiesPreview}</p>

          <div className="text-sm text-slate-700">
            <div className="font-medium">{copyText.homePageContact}</div>
            <div className="text-slate-500">{formatPhone(advocate.phoneNumber)}</div>
          </div>
        </article>
      );
    })
  }

  return (
    <>
      <div className="sticky top-0 bg-white z-10 border-b border-slate-200">
        <header className="bg-[#265b4e]">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-white">{copyText.homePageTitle}</h1>
            </div>
          </div>
        </header>

        <div className="flex pt-4 pb-4 justify-center w-full gap-2 items-center">
          <div className="flex w-1/2 justify-center">
            <div className="relative w-full max-w-xl">
              <input
                type="text"
                className="w-full border h-12 shadow pl-4 pr-10 rounded-full text-gray-800 border-gray-700"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={copyText.homePageSearchPlaceholder}
              />

              {searchTerm.length > 0 && (
                <button
                  type="button"
                  onClick={onClick}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100"
                >
                  {/* used copilot */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <main className="mt-6" style={{ margin: "24px" }}>
        <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {renderCards()}
        </section>
      </main>
    </>
  );
}

function formatPhone(n: number | string) {
  const s = String(n || "");
  if (s.length === 10) {
    return `(${s.slice(0, 3)}) ${s.slice(3, 6)}-${s.slice(6)}`;
  }
  return s;
}
