export default function FilterBar({
  keyword,
  onKeywordChange,
  location,
  onLocationChange,
  mode,
  onModeChange,
  experience,
  onExperienceChange,
  source,
  onSourceChange,
  status = '',
  onStatusChange = () => {},
  sort,
  onSortChange,
  locations,
  showOnlyMatches,
  onShowOnlyMatchesChange,
  hasPreferences,
}) {
  const modes = ['All', 'Remote', 'Hybrid', 'Onsite']
  const experiences = ['All', 'Fresher', '0-1', '1-3', '3-5']
  const sources = ['All', 'LinkedIn', 'Naukri', 'Indeed']
  const statusOptions = ['All', 'Not Applied', 'Applied', 'Rejected', 'Selected']
  const sortOptions = [
    { value: 'latest', label: 'Latest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'match', label: 'Match Score' },
    { value: 'salary-high', label: 'Salary (High)' },
    { value: 'salary-low', label: 'Salary (Low)' },
  ]

  return (
    <div className="jnt-filter">
      <input
        type="search"
        className="kn-input jnt-filter__search"
        placeholder="Search title or company…"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <select className="kn-input jnt-filter__select" value={location} onChange={(e) => onLocationChange(e.target.value)}>
        <option value="">All locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
      <select className="kn-input jnt-filter__select" value={mode} onChange={(e) => onModeChange(e.target.value)}>
        {modes.map((m) => (
          <option key={m} value={m === 'All' ? '' : m.toLowerCase()}>{m}</option>
        ))}
      </select>
      <select className="kn-input jnt-filter__select" value={experience} onChange={(e) => onExperienceChange(e.target.value)}>
        {experiences.map((exp) => (
          <option key={exp} value={exp === 'All' ? '' : exp}>{exp}</option>
        ))}
      </select>
      <select className="kn-input jnt-filter__select" value={source} onChange={(e) => onSourceChange(e.target.value)}>
        {sources.map((s) => (
          <option key={s} value={s === 'All' ? '' : s}>{s}</option>
        ))}
      </select>
      <select className="kn-input jnt-filter__select" value={status} onChange={(e) => onStatusChange(e.target.value)}>
        {statusOptions.map((s) => (
          <option key={s} value={s === 'All' ? '' : s}>{s}</option>
        ))}
      </select>
      <select className="kn-input jnt-filter__select" value={sort} onChange={(e) => onSortChange(e.target.value)}>
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {hasPreferences && (
        <label className="jnt-filter__toggle jnt-checkbox">
          <input
            type="checkbox"
            checked={showOnlyMatches}
            onChange={(e) => onShowOnlyMatchesChange(e.target.checked)}
          />
          Show only jobs above my threshold
        </label>
      )}
    </div>
  )
}
