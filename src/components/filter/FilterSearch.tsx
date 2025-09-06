import {  useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
} from "react-icons/fa";
import { StoreType } from "../../Models/Store";
import { useSearchContext } from "../../context/SearchContext";
import Select from "../form/Select";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import Avatar from "../ui/avatar/Avatar";
import { BACKEND_URL } from "../../consent/api";
import { colors } from "../../utilti/colors";

export default function FilterSearch({
  list_levels,
  list_stores,
}: {
  list_levels: string[];
  list_stores: StoreType[];
}) {

  const { filter, handleFilter } = useSearchContext();
  const [expandedSections, setExpandedSections] = useState({
    levels: true,
    status:true,
    stores: true,
    years: true,
  });
  const [selectedLevels, setSelectedLevels] = useState<string[]>(filter.level);
  const [selectedStatus,setSelectedStatus] = useState<string[]>(filter.status);
  const [selectedStores, setSelectedStores] = useState<number[]>(filter.store);
  const [yearFrom, setYearFrom] = useState<string | undefined>(undefined);
  const [yearTo, setYearTo] = useState<string | undefined>(undefined);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  const toggleSection = (section: string) => {
    setExpandedSections((prev: any) => ({
      ...prev,
      [section]: !prev[`${section}`],
    }));
  };

  const handleLevelChange = (level: any, checked: any) => {
    let newSelectedLevels = [...selectedLevels]; // ✅ نسخة جديدة
    if (checked) {
      newSelectedLevels.push(level);
    } else {
      newSelectedLevels = newSelectedLevels.filter((val) => val !== level);
    }
    setSelectedLevels(newSelectedLevels);
     updateActiveFiltersCount(
      selectedLevels,
      selectedStores,
      selectedStatus,
      yearFrom,
      yearTo
    );
  };

  const handleStoreChange = (store: any, checked: any) => {
    let newSelectedStores = [...selectedStores]; // ✅ نسخة جديدة
    if (checked) {
      newSelectedStores.push(store.id);
    } else {
      newSelectedStores = newSelectedStores.filter((val) => val !== store.id);
    }
    setSelectedStores(newSelectedStores);
    updateActiveFiltersCount(
      selectedLevels,
      selectedStores,
      selectedStatus,
      yearFrom,
      yearTo
    );
  };

  const handleStatusChange = (store: any, checked: any) => {
    let newSelectedStatus = [...selectedStatus!]; // ✅ نسخة جديدة
    if (checked) {
      newSelectedStatus.push(store);
    } else {
      newSelectedStatus = newSelectedStatus.filter((val) => val !== store);
    }
    setSelectedStatus(newSelectedStatus);
    updateActiveFiltersCount(
      selectedLevels,
      selectedStores,
      selectedStatus,
      yearFrom,
      yearTo
    );
  };
  const updateActiveFiltersCount = (
    levels: any,
    stores: any,
    status:any,
    from: any,
    to: any
  ) => {
    let count = levels.size + stores.size + status.size;
    if (from || to) count += 1;
    setActiveFiltersCount(count);
  };

  const clearAllFilters = () => {
    setSelectedLevels([]);
    setSelectedStores([]);
    setYearFrom(undefined);
    setYearTo("");
    setActiveFiltersCount(0);
  };

 
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => ({
    value: `${currentYear - i}`,
    label: `${currentYear - i}`,
  }));

  return (
    <div className=" overflow-y-auto w-72 flex-none bg-white rounded-xl  overflow-hidden hidden md:block">
      {/* Header */}
      {/* <div className="bg-gradient-to-r from-yellow-50 to-indigo-50 p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="p-2 bg-blue-500 rounded-lg"
              style={{ backgroundColor: colors.primaryColor }}
            >
              <FaFilter className="text-white text-sm" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              {activeFiltersCount > 0 && (
                <p
                  className="text-sm text-blue-600"
                  style={{ color: colors.primaryColor }}
                >
                  {activeFiltersCount} active
                </p>
              )}
            </div>
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
            >
              <FaTimes className="text-xs" />
              Clear
            </button>
          )}
        </div>
      </div> */}

      {/* Filter Content */}
      <div className="">
        {/* Levels Section */}
        <div className="border-b border-gray-100 ">
          <button
            onClick={() => toggleSection("levels")}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium text-gray-900">Category</span>
            <div className="flex items-center gap-2">
              {selectedLevels.length > 0 && (
                <span
                  style={{
                    backgroundColor: colors.primaryColor,
                    color: "white",
                  }}
                  className="bg-blue-100 text-xs px-2 py-1 rounded-full"
                >
                  {selectedLevels.length}
                </span>
              )}
              {expandedSections.levels ? (
                <FaChevronUp className="text-gray-400 text-sm" />
              ) : (
                <FaChevronDown className="text-gray-400 text-sm" />
              )}
            </div>
          </button>

          {expandedSections.levels && (
            <div className="px-4 pb-4">
              <div className="space-y-2 max-h-70 overflow-y-auto">
                {list_levels.map((level) => (
                  <label
                    key={level}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer group transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedLevels.includes(level)}
                      onChange={(e) =>
                        handleLevelChange(level, e.target.checked)
                      }
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="flex-1 text-sm text-gray-700 group-hover:text-gray-900">
                      <span
                        className="text-blue-600 font-bold"
                        style={{ color: colors.primaryColor }}
                      >
                        #
                      </span>
                      <span className="ml-1">{level}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-b border-gray-100 ">
          <button
            onClick={() => toggleSection("status")}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium text-gray-900">Status</span>
            <div className="flex items-center gap-2">
              {selectedStatus.length > 0 && (
                <span
                  style={{
                    backgroundColor: colors.primaryColor,
                    color: "white",
                  }}
                  className="bg-blue-100 text-xs px-2 py-1 rounded-full"
                >
                  {selectedStatus.length}
                </span>
              )}
              {expandedSections.status ? (
                <FaChevronUp className="text-gray-400 text-sm" />
              ) : (
                <FaChevronDown className="text-gray-400 text-sm" />
              )}
            </div>
          </button>

          {expandedSections.status && (
            <div className="px-4 pb-4">
              <div className="space-y-2 max-h-70 overflow-y-auto">
                {['All','sale','borrow'].map((level) => (
                  <label
                    key={level}
                    className="flex items-center gap-3 p-1 rounded-lg hover:bg-gray-50 cursor-pointer group transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedStatus.includes(level)}
                      onChange={(e) =>
                        handleStatusChange(level, e.target.checked)
                      }
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="flex-1 text-sm text-gray-700 group-hover:text-gray-900">
                      
                      <span className="ml-1">{level}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Stores Section */}
        <div className="border-b border-gray-100">
          <button
            onClick={() => toggleSection("stores")}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium text-gray-900">Stores</span>
            <div className="flex items-center gap-2">
              {selectedStores.length > 0 && (
                <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
                  {selectedStores.length}
                </span>
              )}
              {expandedSections.stores ? (
                <FaChevronUp className="text-gray-400 text-sm" />
              ) : (
                <FaChevronDown className="text-gray-400 text-sm" />
              )}
            </div>
          </button>

          {expandedSections.stores && (
            <div className="px-4 pb-4">
              <div className="space-y-2 max-h-2/6 overflow-y-auto">
                {list_stores.length > 0 ? (
                  list_stores.map((store) => (
                    <label
                      key={store.id}
                      className="flex items-center gap-3 p-0 rounded-lg hover:bg-gray-50 cursor-pointer group transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStores.includes(store.id)}
                        onChange={(e) =>
                          handleStoreChange(store, e.target.checked)
                        }
                        className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                      />
                      <div className="flex items-center gap-2 flex-1">
                        <Avatar size={'small'} src={BACKEND_URL + store.image}></Avatar>
                        <span className="text-sm text-gray-700 group-hover:text-gray-900 truncate">
                          {store.name}
                        </span>
                      </div>
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No stores available
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Years Section */}
        <div>
          <button
            onClick={() => toggleSection("years")}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium text-gray-900">Years</span>
            <div className="flex items-center gap-2">
              {(yearFrom || yearTo) && (
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                  1
                </span>
              )}
              {expandedSections.years ? (
                <FaChevronUp className="text-gray-400 text-sm" />
              ) : (
                <FaChevronDown className="text-gray-400 text-sm" />
              )}
            </div>
          </button>

          {expandedSections.years && (
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>From</Label>
                  <Select
                    options={years}
                    onChange={(e: any) => {
                      console.log(e);
                      setYearFrom(e);
                      updateActiveFiltersCount(
                        selectedLevels,
                        selectedStores,
                        selectedStatus,
                        e,
                        yearTo
                      );
                    }}
                    placeholder="Year"
                  />
                </div>
                <div>
                  <Label>To</Label>
                  <Select
                    options={years.filter(
                      (year) =>
                        !yearFrom || parseInt(year.value) >= parseInt(yearFrom)
                    )}
                    // defaultValue={}
                    onChange={(e: any) => {
                      setYearTo(e);
                      updateActiveFiltersCount(
                        selectedLevels,
                        selectedStores,
                        selectedStatus,
                        yearFrom,
                        e
                      );
                    }}
                    placeholder="Year"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-full text-center">
          <Button
            className=" my-2 mx-auto w-full"
            style={{backgroundColor:'#000'}}
            onClick={() => {
              handleFilter({
                ...filter,
                level: selectedLevels,
                store: selectedStores,
                status:selectedStatus,
                from_year: yearFrom!,
                to_year: yearTo!,
                page: null,
              });
            }}
            children={
              <>
                Applay <FaCheckCircle></FaCheckCircle>{" "}
              </>
            }
          ></Button>
        </div>
      </div>
    </div>
  );
}
