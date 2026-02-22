// components/SearchableStudentSelect.jsx
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Search, Loader2, X, User, GraduationCap, Phone, AlertCircle } from 'lucide-react';
import axios from 'axios';
import debounce from 'lodash/debounce';

const SearchableStudentSelect = ({ 
  selectedStudentId, 
  onSelect,
  excludeStudentIds = []
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);
  const observerRef = useRef();

  // Fetch selected student if ID provided
  useEffect(() => {
    if (selectedStudentId) {
      const fetchSelectedStudent = async () => {
        try {
          const token = localStorage.getItem('token');
          const response = await axios.get(
            `${import.meta.env.VITE_API_BASE_URL}/v1/students/${selectedStudentId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          setSelectedStudent(response.data);
        } catch (err) {
          console.error('Error fetching selected student:', err);
        }
      };
      fetchSelectedStudent();
    }
  }, [selectedStudentId]);

  // Fetch students with pagination
  const fetchStudents = useCallback(
    async (search, pageNum = 0, append = false) => {
      // Only search if we have 2+ characters or it's initial load with no search
      if (search && search.trim().length < 2 && search.trim().length > 0) {
        setStudents([]);
        setHasMore(false);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token');
        let url = `${import.meta.env.VITE_API_BASE_URL}/v1/students/search/paginated?page=${pageNum}&size=20`;
        
        if (search && search.trim().length >= 2) {
          url += `&query=${encodeURIComponent(search.trim())}`;
        }

        const response = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = response.data;
        
        let newStudents = [];
        let hasNext = false;
        
        if (data.content) {
          newStudents = data.content;
          hasNext = data.hasNext || false;
        }

        // Filter out excluded students
        newStudents = newStudents.filter(s => !excludeStudentIds.includes(s.id));

        setStudents(prev => append ? [...prev, ...newStudents] : newStudents);
        setHasMore(hasNext);
        setPage(pageNum);
        
      } catch (err) {
        console.error('Error fetching students:', err);
        setError('Failed to load students. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    [excludeStudentIds]
  );

  // Debounced version of fetchStudents - FIXED: useMemo instead of useCallback
  const debouncedFetchStudents = useMemo(
    () => debounce((search, pageNum, append) => {
      fetchStudents(search, pageNum, append);
    }, 300),
    [fetchStudents]
  );

  // Initial load when dropdown opens
  useEffect(() => {
    if (isOpen && !selectedStudent) {
      fetchStudents('', 0, false);
    }
  }, [isOpen, selectedStudent, fetchStudents]);

  // Handle search input
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setPage(0);
    debouncedFetchStudents(value, 0, false);
  };

  // Handle student selection
  const handleSelect = (student) => {
    setSelectedStudent(student);
    onSelect(student);
    setIsOpen(false);
    setSearchTerm('');
  };

  // Handle clear selection
  const handleClear = () => {
    setSelectedStudent(null);
    onSelect(null);
    setSearchTerm('');
    setIsOpen(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedFetchStudents.cancel();
    };
  }, [debouncedFetchStudents]);

  // Infinite scroll observer
  const lastStudentRef = useCallback(node => {
    if (isLoading) return;
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchStudents(searchTerm, page + 1, true);
      }
    });
    
    if (node) observerRef.current.observe(node);
  }, [isLoading, hasMore, searchTerm, page, fetchStudents]);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Selected student display */}
      {selectedStudent ? (
        <div className="flex items-center justify-between p-3 bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {selectedStudent.fullName}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                  {selectedStudent.grade}
                </span>
                <span className="text-xs text-gray-500">
                  ID: {selectedStudent.studentId}
                </span>
              </div>
              {selectedStudent.phone && (
                <div className="flex items-center gap-1 mt-1">
                  <Phone className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-600">{selectedStudent.phone}</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleClear}
            className="p-1.5 hover:bg-white rounded-full transition-colors"
            title="Change student"
            type="button"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      ) : (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            onFocus={() => setIsOpen(true)}
            placeholder="Search by name, ID, or grade (min 2 characters)..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
      )}

      {/* Dropdown results */}
      {isOpen && !selectedStudent && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-80 overflow-y-auto">
          {isLoading && students.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-6">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              <p className="text-sm text-gray-600 mt-2">Searching...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-center">
              <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          ) : students.length > 0 ? (
            <>
              {students.map((student, index) => (
                <div
                  key={student.id}
                  ref={index === students.length - 1 ? lastStudentRef : null}
                  onClick={() => handleSelect(student)}
                  className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg shrink-0">
                      <GraduationCap className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {student.fullName}
                        </p>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full shrink-0">
                          {student.grade}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        ID: {student.studentId}
                      </p>
                      {student.phone && (
                        <div className="flex items-center gap-1 mt-1">
                          <Phone className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-600">{student.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && hasMore && (
                <div className="flex items-center justify-center p-2">
                  <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                </div>
              )}
            </>
          ) : searchTerm.trim().length >= 2 ? (
            <div className="p-6 text-center">
              <p className="text-sm text-gray-500">No students found</p>
              <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
            </div>
          ) : searchTerm.trim().length > 0 ? (
            <div className="p-6 text-center">
              <p className="text-sm text-gray-500">Type at least 2 characters to search</p>
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm text-gray-500">Start typing to search for students</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchableStudentSelect;