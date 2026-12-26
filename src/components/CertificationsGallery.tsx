import { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  Filter,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import certsRaw from '../data/certifications.json';
import { Certification, CertificationsDataset } from '../types/portfolio';

const dataset = certsRaw as CertificationsDataset;

const CATEGORY_ORDER = [
  'All',
  'AWS',
  'Cloud Computing',
  'Generative AI',
  'Artificial Intelligence',
  'Programming',
  'Software Development',
  'Database',
  'Other Professional Certifications',
] as const;

type SortOption = 'featured' | 'newest' | 'oldest';

export function CertificationsGallery() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedIssuer, setSelectedIssuer] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loadedThumbs, setLoadedThumbs] = useState<Record<string, boolean>>({});

  const issuers = useMemo(() => {
    const set = new Set(dataset.certifications.map((c) => c.issuer));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: dataset.certifications.length };
    for (const cert of dataset.certifications) {
      counts[cert.category] = (counts[cert.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredCerts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = dataset.certifications.filter((cert) => {
      if (selectedCategory !== 'All' && cert.category !== selectedCategory) return false;
      if (selectedIssuer !== 'All' && cert.issuer !== selectedIssuer) return false;
      if (!q) return true;
      const haystack = [
        cert.title,
        cert.issuer,
        cert.category,
        cert.accreditation || '',
        cert.credentialId || '',
        ...cert.skills,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.redirectOnClick !== b.redirectOnClick) return a.redirectOnClick ? -1 : 1;
        if (a.redirectOnClick && b.redirectOnClick) return 0;
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.issueDate.localeCompare(a.issueDate);
      }
      if (sortBy === 'newest') {
        return b.issueDate.localeCompare(a.issueDate);
      }
      return a.issueDate.localeCompare(b.issueDate);
    });
  }, [search, selectedCategory, selectedIssuer, sortBy]);

  const activeIndex = useMemo(() => {
    if (!activeCert) return -1;
    return filteredCerts.findIndex((c) => c.id === activeCert.id);
  }, [activeCert, filteredCerts]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      setZoomed(false);
      setActiveCert(filteredCerts[activeIndex - 1]);
    }
  }, [activeIndex, filteredCerts]);

  const handleNext = useCallback(() => {
    if (activeIndex >= 0 && activeIndex < filteredCerts.length - 1) {
      setZoomed(false);
      setActiveCert(filteredCerts[activeIndex + 1]);
    }
  }, [activeIndex, filteredCerts]);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
        setZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert, handlePrev, handleNext]);

  const handleCopyId = (idText: string) => {
    navigator.clipboard?.writeText(idText);
    setCopiedId(idText);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCardClick = (cert: Certification) => {
    // Explicit user requirement: clicking AWS certificate redirects to Credly badge URL
    if (cert.redirectOnClick && cert.verificationUrl) {
      window.open(cert.verificationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setZoomed(false);
    setActiveCert(cert);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedIssuer('All');
    setSortBy('featured');
  };

  return (
    <section
      id="certifications"
      className="py-24 sm:py-28 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                05 / Verified Credentials
              </p>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                {dataset.totalCount} Unique Certifications
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Professional Certifications Gallery
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Complete archive of cloud, Generative AI, enterprise software engineering, and industry job simulation credentials. Exact duplicates were verified and removed during ingestion.
            </p>
          </div>
        </div>

        {/* Search & Filter Control Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0D0F16] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm space-y-4">
          <div className="grid md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by certificate name, skill, issuer, or credential ID..."
                aria-label="Search certifications"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-[#07080B] border border-zinc-200 dark:border-white/[0.1] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            {/* Issuer Select */}
            <div className="md:col-span-3 relative">
              <Filter className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedIssuer}
                onChange={(e) => setSelectedIssuer(e.target.value)}
                aria-label="Filter by issuing organization"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-[#07080B] border border-zinc-200 dark:border-white/[0.1] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                {issuers.map((issuer) => (
                  <option key={issuer} value={issuer}>
                    {issuer === 'All' ? 'All Organizations' : issuer}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-3 relative">
              <SlidersHorizontal className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort certifications"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-[#07080B] border border-zinc-200 dark:border-white/[0.1] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="featured">Flagship &amp; Featured First</option>
                <option value="newest">Newest Issued First</option>
                <option value="oldest">Oldest Issued First</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {CATEGORY_ORDER.filter((cat) => (categoryCounts[cat] || 0) > 0).map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isSelected
                      ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white'
                      : 'bg-zinc-50 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded ${
                      isSelected
                        ? 'bg-white/20 dark:bg-zinc-900/15'
                        : 'bg-zinc-200/80 dark:bg-white/[0.08]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Result Count */}
        <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <span>
            Showing {filteredCerts.length} of {dataset.totalCount} certificates
          </span>
          {(search || selectedCategory !== 'All' || selectedIssuer !== 'All') && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Responsive Grid */}
        {filteredCerts.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-zinc-300 dark:border-white/[0.12] text-center space-y-3">
            <Award className="w-8 h-8 text-zinc-400 mx-auto" />
            <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">
              No certificates match your current filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500"
            >
              Show all {dataset.totalCount} certifications
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert) => {
              const isThumbLoaded = Boolean(loadedThumbs[cert.id]);
              return (
                <motion.div
                  key={cert.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.3 }}
                  onClick={() => handleCardClick(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(cert);
                    }
                  }}
                  aria-label={
                    cert.redirectOnClick
                      ? `Open Credly verification for ${cert.title}`
                      : `Inspect ${cert.title}`
                  }
                  className={`group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#0D0F16] border transition-all duration-300 flex flex-col justify-between shadow-sm hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    cert.redirectOnClick
                      ? 'border-amber-500/40 dark:border-amber-400/35 hover:border-amber-500 dark:hover:border-amber-400 shadow-amber-500/5'
                      : 'border-zinc-200/90 dark:border-white/[0.08] hover:border-indigo-500/45'
                  }`}
                >
                  {/* Thumbnail Preview */}
                  <div className="relative aspect-[16/11] bg-zinc-100 dark:bg-[#07080B] overflow-hidden border-b border-zinc-200/70 dark:border-white/[0.06]">
                    {!isThumbLoaded && (
                      <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-white/[0.04]" />
                    )}
                    <img
                      src={cert.thumbUrl}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      decoding="async"
                      onLoad={() =>
                        setLoadedThumbs((prev) => ({ ...prev, [cert.id]: true }))
                      }
                      className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ${
                        isThumbLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium bg-zinc-950/80 text-white backdrop-blur-md border border-white/10">
                        {cert.category}
                      </span>

                      {cert.redirectOnClick && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold bg-amber-500 text-zinc-950 shadow-sm">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Credly Badge</span>
                        </span>
                      )}
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-zinc-950/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      {cert.redirectOnClick ? (
                        <>
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-zinc-950 shadow-lg">
                            <span>Verify on Credly</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setZoomed(false);
                              setActiveCert(cert);
                            }}
                            aria-label={`Preview image of ${cert.title}`}
                            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-zinc-950 shadow-lg">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <span className="truncate text-indigo-600 dark:text-indigo-400 font-medium">
                          {cert.issuer}
                        </span>
                        <span className="shrink-0">{cert.displayDate}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-snug">
                        {cert.title}
                      </h3>

                      {cert.accreditation && (
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {cert.accreditation}
                        </p>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="pt-3 border-t border-zinc-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                        {cert.credentialId ? `ID: ${cert.credentialId.slice(0, 14)}${cert.credentialId.length > 14 ? '…' : ''}` : cert.duration || 'Verified Record'}
                      </span>

                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          Inspect →
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setActiveCert(null);
              setZoomed(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[92vh] rounded-2xl bg-white dark:bg-[#0C0E14] border border-zinc-200 dark:border-white/[0.12] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
            >
              {/* Image Viewer */}
              <div className="relative flex-1 bg-zinc-100 dark:bg-[#06070A] flex items-center justify-center p-4 sm:p-6 overflow-auto min-h-[300px] lg:min-h-[540px]">
                <img
                  src={activeCert.fullUrl}
                  alt={activeCert.title}
                  onClick={() => setZoomed((z) => !z)}
                  className={`max-w-full rounded-lg shadow-xl transition-transform duration-300 cursor-zoom-in ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'max-h-[75vh] object-contain'
                  }`}
                />

                {/* Top Controls inside image pane */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-zinc-900/80 text-white backdrop-blur-md">
                    {activeIndex + 1} / {filteredCerts.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    className="pointer-events-auto p-2 rounded-lg bg-zinc-900/80 text-white hover:bg-zinc-900 backdrop-blur-md border border-white/10"
                  >
                    {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                </div>

                {/* Prev / Next Arrows */}
                {activeIndex > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous certificate"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-900/80 text-white hover:bg-zinc-900 border border-white/15 shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                {activeIndex < filteredCerts.length - 1 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next certificate"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-900/80 text-white hover:bg-zinc-900 border border-white/15 shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Metadata Sidebar */}
              <div className="w-full lg:w-[360px] shrink-0 p-6 border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-white/[0.08] flex flex-col justify-between gap-6 overflow-y-auto">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                      {activeCert.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCert(null);
                        setZoomed(false);
                      }}
                      aria-label="Close modal"
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                      {activeCert.issuer}
                    </p>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white leading-snug">
                      {activeCert.title}
                    </h3>
                    {activeCert.accreditation && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {activeCert.accreditation}
                      </p>
                    )}
                  </div>

                  <dl className="space-y-3 text-sm pt-2 border-t border-zinc-200/80 dark:border-white/[0.07]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-zinc-500 dark:text-zinc-400">Issued</dt>
                      <dd className="font-mono text-zinc-900 dark:text-zinc-100">
                        {activeCert.displayDate}
                      </dd>
                    </div>

                    {activeCert.expirationDate && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-zinc-500 dark:text-zinc-400">Valid Through</dt>
                        <dd className="font-mono text-zinc-900 dark:text-zinc-100">
                          {activeCert.expirationDate}
                        </dd>
                      </div>
                    )}

                    {activeCert.duration && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-zinc-500 dark:text-zinc-400">Course Length</dt>
                        <dd className="font-mono text-zinc-900 dark:text-zinc-100">
                          {activeCert.duration}
                        </dd>
                      </div>
                    )}

                    {activeCert.credentialId && (
                      <div className="space-y-1">
                        <dt className="text-zinc-500 dark:text-zinc-400 text-xs">
                          Credential ID
                        </dt>
                        <dd className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08]">
                          <span className="font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all">
                            {activeCert.credentialId}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyId(activeCert.credentialId!)}
                            aria-label="Copy credential ID"
                            className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white shrink-0"
                          >
                            {copiedId === activeCert.credentialId ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </dd>
                      </div>
                    )}
                  </dl>

                  {activeCert.skills.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Topics Covered
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeCert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-zinc-200/80 dark:border-white/[0.07]">
                  {activeCert.verificationUrl && (
                    <a
                      href={activeCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify Official Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <p className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 truncate">
                    Source: {activeCert.originalFilename}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
