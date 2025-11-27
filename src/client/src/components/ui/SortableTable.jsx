import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, X, Search } from 'lucide-react';

/**
 * Sortable and filterable table component with Minerion visual identity
 * Automatically detects data types (number, date, string) for intelligent sorting
 * Supports per-column filtering that works in combination with sorting
 */
export const SortableTable = ({ children, ...props }) => {
  const [sortConfig, setSortConfig] = useState({ columnIndex: null, direction: null });
  const [filters, setFilters] = useState({});

  // Extract table data from children
  const { headers, rows } = useMemo(() => {
    let extractedHeaders = [];
    let extractedRows = [];

    // Helper function to extract text from complex React elements
    const extractText = (element) => {
      if (!element) return '';
      if (typeof element === 'string') return element;
      if (typeof element === 'number') return String(element);

      if (Array.isArray(element)) {
        return element.map(extractText).join('');
      }

      if (element.props?.children) {
        return extractText(element.props.children);
      }

      return '';
    };

    // Helper to process table sections
    const processSection = (section) => {
      if (!section || !section.props?.children) return [];

      const rows = Array.isArray(section.props.children)
        ? section.props.children.filter(Boolean)
        : [section.props.children].filter(Boolean);

      return rows.map(row => {
        if (!row || !row.props?.children) return [];

        const cells = Array.isArray(row.props.children)
          ? row.props.children.filter(Boolean)
          : [row.props.children].filter(Boolean);

        return cells.map(cell => extractText(cell));
      }).filter(row => row.length > 0);
    };

    // Find thead and tbody in children
    const findSections = (element) => {
      if (!element) return;

      if (Array.isArray(element)) {
        element.forEach(findSections);
        return;
      }

      if (element.type === 'thead') {
        const headerRows = processSection(element);
        if (headerRows.length > 0) {
          extractedHeaders = headerRows[0];
        }
      } else if (element.type === 'tbody') {
        extractedRows = processSection(element);
      } else if (element.props?.children) {
        findSections(element.props.children);
      }
    };

    findSections(children);

    console.log('[SortableTable] Extracted headers:', extractedHeaders);
    console.log('[SortableTable] Extracted rows:', extractedRows);

    return { headers: extractedHeaders, rows: extractedRows };
  }, [children]);

  /**
   * Detect data type of a column
   */
  const detectColumnType = (columnIndex) => {
    const values = rows.map(row => row[columnIndex]).filter(val => val && val.trim());

    if (values.length === 0) return 'string';

    // Check if all values are numbers
    const allNumbers = values.every(val => !isNaN(parseFloat(val.replace(/[^\d.-]/g, ''))));
    if (allNumbers) return 'number';

    // Check if all values are dates
    const allDates = values.every(val => {
      const date = new Date(val);
      return !isNaN(date.getTime());
    });
    if (allDates) return 'date';

    return 'string';
  };

  /**
   * Apply filters to rows
   */
  const filteredRows = useMemo(() => {
    const activeFilters = Object.entries(filters).filter(([_, value]) => value && value.trim());

    if (activeFilters.length === 0) {
      return rows;
    }

    return rows.filter(row => {
      return activeFilters.every(([columnIndex, filterValue]) => {
        const cellValue = (row[columnIndex] || '').toString().toLowerCase();
        const searchValue = filterValue.toLowerCase();
        return cellValue.includes(searchValue);
      });
    });
  }, [rows, filters]);

  /**
   * Sort filtered rows based on column and direction
   */
  const sortedAndFilteredRows = useMemo(() => {
    if (sortConfig.columnIndex === null || sortConfig.direction === null) {
      return filteredRows;
    }

    const columnType = detectColumnType(sortConfig.columnIndex);
    const sorted = [...filteredRows].sort((a, b) => {
      const aVal = a[sortConfig.columnIndex] || '';
      const bVal = b[sortConfig.columnIndex] || '';

      let comparison = 0;

      if (columnType === 'number') {
        const aNum = parseFloat(aVal.replace(/[^\d.-]/g, '')) || 0;
        const bNum = parseFloat(bVal.replace(/[^\d.-]/g, '')) || 0;
        comparison = aNum - bNum;
      } else if (columnType === 'date') {
        const aDate = new Date(aVal).getTime() || 0;
        const bDate = new Date(bVal).getTime() || 0;
        comparison = aDate - bDate;
      } else {
        comparison = aVal.localeCompare(bVal, 'pt-BR', { sensitivity: 'base' });
      }

      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [filteredRows, sortConfig]);

  /**
   * Handle header click to toggle sort
   */
  const handleSort = (columnIndex) => {
    setSortConfig(prevConfig => {
      if (prevConfig.columnIndex === columnIndex) {
        // Cycle through: asc -> desc -> null
        if (prevConfig.direction === 'asc') {
          return { columnIndex, direction: 'desc' };
        } else if (prevConfig.direction === 'desc') {
          return { columnIndex: null, direction: null };
        }
      }
      return { columnIndex, direction: 'asc' };
    });
  };

  /**
   * Get sort icon for a column
   */
  const getSortIcon = (columnIndex) => {
    if (sortConfig.columnIndex !== columnIndex) {
      return <ArrowUpDown className="w-3 h-3 text-gray-500 opacity-50" />;
    }

    if (sortConfig.direction === 'asc') {
      return <ArrowUp className="w-3 h-3 text-minerion-lime" />;
    }

    return <ArrowDown className="w-3 h-3 text-minerion-lime" />;
  };

  /**
   * Handle filter change for a column
   */
  const handleFilterChange = (columnIndex, value) => {
    setFilters(prev => ({
      ...prev,
      [columnIndex]: value
    }));
  };

  /**
   * Clear filter for a column
   */
  const clearFilter = (columnIndex) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[columnIndex];
      return newFilters;
    });
  };

  /**
   * Clear all filters
   */
  const clearAllFilters = () => {
    setFilters({});
  };

  /**
   * Check if any filter is active
   */
  const hasActiveFilters = Object.values(filters).some(value => value && value.trim());

  return (
    <div className="relative">
      {/* Clear all filters button */}
      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="absolute -top-8 right-0 text-xs text-minerion-lime hover:text-minerion-lime-hover flex items-center gap-1 transition-colors z-10"
          title="Limpar todos os filtros"
        >
          <X className="w-3 h-3" />
          Limpar filtros
        </button>
      )}

      <table {...props} className="w-full border-collapse mb-4 text-xs overflow-hidden rounded-lg">
        <thead className="bg-minerion-dark-tertiary">
          {/* Header row with sort controls */}
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="bg-minerion-dark-tertiary p-0 text-left font-bold border-b border-minerion-lime/30 text-minerion-lime"
              >
                {/* Sort button */}
                <div
                  onClick={() => handleSort(index)}
                  className="px-3 py-2 cursor-pointer hover:bg-minerion-dark-tertiary/70 transition-colors select-none"
                  title={`Clique para ordenar por ${header}`}
                >
                  <div className="flex items-center gap-2 justify-between uppercase tracking-wide">
                    <span>{header}</span>
                    {getSortIcon(index)}
                  </div>
                </div>
              </th>
            ))}
          </tr>

          {/* Filter row */}
          <tr>
            {headers.map((header, index) => (
              <th
                key={`filter-${index}`}
                className="bg-minerion-dark-tertiary/50 p-2 border-b-2 border-minerion-lime"
              >
                <div className="relative flex items-center">
                  {/* Search icon */}
                  <Search className="absolute left-2 w-3 h-3 text-gray-500 pointer-events-none" />

                  {/* Filter input */}
                  <input
                    type="text"
                    value={filters[index] || ''}
                    onChange={(e) => handleFilterChange(index, e.target.value)}
                    placeholder={`Filtrar ${header.toLowerCase()}...`}
                    className="w-full bg-minerion-dark-tertiary text-white text-xs pl-7 pr-7 py-1.5 rounded border border-gray-600 focus:border-minerion-lime focus:outline-none focus:ring-1 focus:ring-minerion-lime/50 transition-colors placeholder-gray-500"
                    onClick={(e) => e.stopPropagation()}
                  />

                  {/* Clear button */}
                  {filters[index] && (
                    <button
                      onClick={() => clearFilter(index)}
                      className="absolute right-2 text-gray-400 hover:text-minerion-lime transition-colors"
                      title="Limpar filtro"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedAndFilteredRows.length > 0 ? (
            sortedAndFilteredRows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 0 ? '' : 'bg-minerion-dark-tertiary/30'}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="p-3 border-b border-gray-700 hover:bg-minerion-dark-tertiary/50 transition-colors duration-200"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={headers.length}
                className="p-6 text-center text-gray-400 italic"
              >
                <div className="flex flex-col items-center gap-2">
                  <Search className="w-8 h-8 text-gray-600" />
                  <span>Nenhum resultado encontrado para os filtros aplicados</span>
                  <button
                    onClick={clearAllFilters}
                    className="text-minerion-lime hover:text-minerion-lime-hover text-xs underline mt-2"
                  >
                    Limpar todos os filtros
                  </button>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
