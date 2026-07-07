import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { getMatchedConsultants } from '../utils/matchScore';
import { consultants } from '../data/consultants';
import ConsultantCard from '../components/consultant/ConsultantCard';
import FilterSidebar from '../components/consultant/FilterSidebar';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import './SearchResults.css';

export default function SearchResults() {
  const { searchPreferences, toggleSaveConsultant, savedConsultants } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('match'); // 'match', 'price-low', 'price-high', 'rating', 'experience'
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Initial Filter State
  const initialFilters = {
    price: { min: '', max: '' },
    rating: 0,
    experience: '',
    languages: [],
    availability: '',
    specializations: []
  };
  const [filters, setFilters] = useState(initialFilters);

  // Determine base data (AI matched or default)
  const baseConsultants = useMemo(() => {
    if (searchPreferences) {
      return getMatchedConsultants(searchPreferences);
    } else {
      // Default: map with default match scores
      return consultants.map(c => ({
        ...c,
        matchScore: c.rating >= 4.9 ? 95 : c.rating >= 4.8 ? 89 : 78
      }));
    }
  }, [searchPreferences]);

  // Apply filters and search queries
  const filteredConsultants = useMemo(() => {
    return baseConsultants.filter(consultant => {
      // 1. Text Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = consultant.name.toLowerCase().includes(query);
        const matchesTitle = consultant.title.toLowerCase().includes(query);
        const matchesBio = consultant.bio.toLowerCase().includes(query);
        const matchesSpecs = consultant.specializations.some(s => s.toLowerCase().includes(query));
        if (!matchesName && !matchesTitle && !matchesBio && !matchesSpecs) return false;
      }

      // 2. Price filter
      if (filters.price.min !== '' && consultant.sessionFee < filters.price.min) return false;
      if (filters.price.max !== '' && consultant.sessionFee > filters.price.max) return false;

      // 3. Rating filter
      if (filters.rating > 0 && consultant.rating < filters.rating) return false;

      // 4. Experience filter
      if (filters.experience) {
        const exp = consultant.experience;
        if (filters.experience === '0-5' && exp > 5) return false;
        if (filters.experience === '5-10' && (exp <= 5 || exp > 10)) return false;
        if (filters.experience === '10-15' && (exp <= 10 || exp > 15)) return false;
        if (filters.experience === '15+' && exp <= 15) return false;
      }

      // 5. Languages filter
      if (filters.languages.length > 0) {
        const hasLang = filters.languages.every(lang => consultant.languages.includes(lang));
        if (!hasLang) return false;
      }

      // 6. Availability filter
      if (filters.availability && consultant.availability !== filters.availability) return false;

      // 7. Specialization filter
      if (filters.specializations.length > 0) {
        const hasSpec = filters.specializations.some(spec => consultant.specializations.includes(spec));
        if (!hasSpec) return false;
      }

      return true;
    });
  }, [baseConsultants, searchQuery, filters]);

  // Apply sorting
  const sortedConsultants = useMemo(() => {
    const sorted = [...filteredConsultants];
    switch (sortOption) {
      case 'price-low':
        return sorted.sort((a, b) => a.sessionFee - b.sessionFee);
      case 'price-high':
        return sorted.sort((a, b) => b.sessionFee - a.sessionFee);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'experience':
        return sorted.sort((a, b) => b.experience - a.experience);
      case 'match':
      default:
        return sorted.sort((a, b) => b.matchScore - a.matchScore);
    }
  }, [filteredConsultants, sortOption]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const handleSave = (id) => {
    toggleSaveConsultant(id);
  };

  return (
    <div className="search-results-page">
      <Navbar />

      <main className="container section">
        {/* Banner */}
        <div className="search-results-page__header card glass">
          <div className="search-results-page__header-content">
            <h2 className="search-results-page__title">
              {searchPreferences ? 'Your AI Matches' : 'Find Career Consultants'}
            </h2>
            <p className="search-results-page__subtitle">
              {searchPreferences 
                ? 'We computed compatibility scoring based on your stream, interests, and milestones.' 
                : 'Browse India\'s top certified mentors for interactive, personalized guidance.'
              }
            </p>
          </div>

          <div className="search-results-page__search-bar">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, skill, or specialization..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                className="clear-search" 
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="toolbar__left">
            <span className="results-count font-semibold">
              Showing {sortedConsultants.length} consultants
            </span>
          </div>

          <div className="toolbar__right">
            <button 
              className="btn btn--secondary btn--sm toolbar__filter-trigger"
              onClick={() => setShowMobileFilters(true)}
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </button>

            <div className="sort-dropdown">
              <ArrowUpDown size={16} className="sort-icon" />
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="sort-select"
                aria-label="Sort consultants"
              >
                <option value="match">Sort: Best Match</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
                <option value="experience">Experience: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="search-layout">
          {/* Desktop Filter Sidebar */}
          <div className="search-layout__sidebar">
            <FilterSidebar 
              filters={filters} 
              onFilterChange={handleFilterChange} 
              onReset={handleResetFilters}
            />
          </div>

          {/* Results list */}
          <div className="search-layout__results">
            {sortedConsultants.length > 0 ? (
              <div className="grid grid--3 results-grid">
                {sortedConsultants.map((consultant) => (
                  <ConsultantCard 
                    key={consultant.id}
                    consultant={consultant}
                    onBook={() => {}}
                    onSave={handleSave}
                    isSaved={savedConsultants.includes(consultant.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state card text-center glass">
                <h3>No consultants found</h3>
                <p>Try clearing some filters or widening your search query parameters.</p>
                <button className="btn btn--primary btn--sm" onClick={handleResetFilters}>
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filters Drawer Modal */}
      {showMobileFilters && (
        <div className="mobile-filters-overlay animate-fade-in">
          <div className="mobile-filters-modal animate-slide-up">
            <div className="mobile-filters-modal__header">
              <h3>Filters</h3>
              <button 
                className="btn btn--icon btn--ghost" 
                onClick={() => setShowMobileFilters(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mobile-filters-modal__body">
              <FilterSidebar 
                filters={filters} 
                onFilterChange={handleFilterChange} 
                onReset={handleResetFilters}
              />
            </div>
            <div className="mobile-filters-modal__footer">
              <button className="btn btn--primary btn--full" onClick={() => setShowMobileFilters(false)}>
                Apply Filters ({filteredConsultants.length} matches)
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
