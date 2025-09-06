// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//     FaTools, FaHardHat, FaOilCan, FaCogs, FaSearch, FaCalendarAlt,
//     FaWarehouse, FaBoxes, FaArrowLeft, FaEdit, FaTrash, FaDownload,
//     FaBarcode, FaIndustry, FaUserTie, FaMapMarkerAlt, FaPhoneAlt,
//     FaClock, FaHistory, FaExclamationTriangle, FaCheckCircle,
//     FaPrint, FaShare, FaChartLine
// } from 'react-icons/fa';
// import { Product } from '../../Models/product';
// import Breadcrumbs from '@mui/material/Breadcrumbs';

// // Extended Product type for details page
// interface ProductDetails extends Product {
//     id: number;
//     model?: string;
//     serial_number?: string;
//     manufacturer?: string;
//     supplier?: string;
//     price?: number;
//     warranty_until?: string;
//     last_maintenance?: string;
//     next_maintenance?: string;
//     location_details?: string;
//     responsible_person?: string;
//     contact_number?: string;
//     specifications?: {
//         [key: string]: string;
//     };
//     maintenance_history?: {
//         date: string;
//         type: string;
//         status: string;
//         technician: string;
//     }[];
// }

// // Mock data - replace with your API call
// const mockProductDetails: ProductDetails = {
//     id: 1,
//     name: "Hydraulic Pump System Model HP-2500",
//     level: "production",
//     status: "good",
//     store: "Warehouse A-1",
//     quantity: 25,
//     purchase_date: "2023-08-15",
//     model: "HP-2500-Pro",
//     serial_number: "HP25001234567",
//     manufacturer: "HydroTech Industries",
//     supplier: "Industrial Equipment Co.",
//     price: 45000,
//     warranty_until: "2025-08-15",
//     last_maintenance: "2024-01-15",
//     next_maintenance: "2024-07-15",
//     location_details: "Section B, Row 3, Shelf 2",
//     responsible_person: "Ahmed Al-Salem",
//     contact_number: "+966 50 123 4567",
//     specifications: {
//         power: "50 HP",
//         flow_rate: "250 GPM",
//         pressure: "3000 PSI",
//         weight: "450 kg",
//         dimensions: "120 x 80 x 90 cm"
//     },
//     maintenance_history: [
//         { date: "2024-01-15", type: "Routine Maintenance", status: "Completed", technician: "Mohammed Hassan" },
//         { date: "2023-11-20", type: "Oil Change", status: "Completed", technician: "Sara Ahmed" },
//         { date: "2023-09-10", type: "Filter Replacement", status: "Completed", technician: "Ali Abdullah" }
//     ]
// };

// function getLevelIcon(level: string): React.ReactNode {
//     switch (level) {
//         case 'drilling':
//             return <FaHardHat className="text-orange-500 text-xl" />;
//         case 'exploration':
//             return <FaSearch className="text-blue-500 text-xl" />;
//         case 'production':
//             return <FaOilCan className="text-green-500 text-xl" />;
//         case 'operations':
//             return <FaCogs className="text-purple-500 text-xl" />;
//         case 'maintenance':
//             return <FaTools className="text-red-500 text-xl" />;
//         default:
//             return <FaCogs className="text-gray-500 text-xl" />;
//     }
// }

// function getStatusConfig(status: string): {
//     color: string;
//     bgColor: string;
//     borderColor: string;
//     icon: React.ReactNode;
// } {
//     switch (status.toLowerCase()) {
//         case 'good':
//         case 'excellent':
//         case 'operational':
//             return {
//                 color: 'text-emerald-700',
//                 bgColor: 'bg-emerald-50',
//                 borderColor: 'border-emerald-200',
//                 icon: <FaCheckCircle className="text-emerald-500" />
//             };
//         case 'needs maintenance':
//         case 'fair':
//         case 'warning':
//             return {
//                 color: 'text-amber-700',
//                 bgColor: 'bg-amber-50',
//                 borderColor: 'border-amber-200',
//                 icon: <FaExclamationTriangle className="text-amber-500" />
//             };
//         case 'poor':
//         case 'damaged':
//         case 'critical':
//             return {
//                 color: 'text-red-700',
//                 bgColor: 'bg-red-50',
//                 borderColor: 'border-red-200',
//                 icon: <FaExclamationTriangle className="text-red-500" />
//             };
//         default:
//             return {
//                 color: 'text-slate-700',
//                 bgColor: 'bg-slate-50',
//                 borderColor: 'border-slate-200',
//                 icon: <FaCheckCircle className="text-slate-500" />
//             };
//     }
// }

// export const ProductDetails: React.FC = () => {
//     const { id } = useParams<{ id: string }>();
//     const navigate = useNavigate();
//     const [product, setProduct] = useState<ProductDetails | null>(null);
//     const [loading, setLoading] = useState<boolean>(true);
//     const [activeTab, setActiveTab] = useState<string>('overview');

//     useEffect(() => {
//         // Simulate API call - replace with actual API call
//         const fetchProduct = async () => {
//             try {
//                 setLoading(true);
//                 // Simulate network delay
//                 await new Promise(resolve => setTimeout(resolve, 1000));

//                 // In real app, make API call here:
//                 // const response = await fetch(`/api/equipment/${id}`);
//                 // const data = await response.json();
//                 // setProduct(data);

//                 setProduct(mockProductDetails);
//             } catch (error) {
//                 console.error('Error fetching product:', error);
//                 setProduct(null);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         if (id) {
//             fetchProduct();
//         }
//     }, [id]);

//     const handleBack = (): void => {
//         navigate(-1);
//     };

//     const handleEdit = (): void => {
//         navigate(`/equipment/edit/${id}`);
//     };

//     const handleDelete = (): void => {
//         if (window.confirm('Are you sure you want to delete this equipment?')) {
//             // Delete logic here
//             console.log('Delete equipment:', id);
//             navigate('/equipment');
//         }
//     };

//     if (loading) {
//         return (
//             <div className="min-h-screen bg-slate-50 p-6">
//                 <div className="max-w-6xl mx-auto">
//                     <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
//                         <div className="px-4 py-6 md:px-6 xl:px-7.5">
//                             <div className="animate-pulse">
//                                 <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-6"></div>
//                                 <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
//                                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                                     <div className="lg:col-span-2 space-y-4">
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
//                                     </div>
//                                     <div className="space-y-4">
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
//                                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     if (!product) {
//         return (
//             <>
//                 <Breadcrumbs pageName="Equipment Details" />

//                 <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
//                     <div className="p-12 text-center">
//                         <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <FaExclamationTriangle className="text-red-500 text-xl" />
//                         </div>
//                         <h3 className="text-lg font-medium text-black dark:text-white mb-2">Equipment Not Found</h3>
//                         <p className="text-body dark:text-bodydark mb-6">
//                             The equipment you're looking for doesn't exist or has been removed.
//                         </p>
//                         <button
//                             onClick={handleBack}
//                             className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-opacity-90 transition-colors"
//                         >
//                             <FaArrowLeft className="mr-2 text-xs" />
//                             Go Back
//                         </button>
//                     </div>
//                 </div>
//             </>)

//     }

//     const statusConfig = getStatusConfig(product.status);

//     return (
//         <div className="min-h-screen bg-slate-50 p-6">
//             <div className="max-w-6xl mx-auto">

//                 {/* Action Buttons Header */}
//                 <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                     <button
//                         onClick={handleBack}
//                         className="inline-flex items-center gap-2 text-sm font-medium text-body dark:text-bodydark hover:text-primary"
//                     >
//                         <FaArrowLeft />
//                         Back to Equipment List
//                     </button>
//                     <div className="flex items-center gap-3">
//                         <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-body dark:text-bodydark bg-white dark:bg-boxdark border border-stroke dark:border-strokedark rounded-lg hover:bg-gray-1 dark:hover:bg-meta-4 transition-colors">
//                             <FaPrint className="mr-2 text-xs" />
//                             Print
//                         </button>
//                         <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-body dark:text-bodydark bg-white dark:bg-boxdark border border-stroke dark:border-strokedark rounded-lg hover:bg-gray-1 dark:hover:bg-meta-4 transition-colors">
//                             <FaDownload className="mr-2 text-xs" />
//                             Export
//                         </button>
//                         <button
//                             onClick={handleEdit}
//                             className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-opacity-90 transition-colors"
//                         >
//                             <FaEdit className="mr-2 text-xs" />
//                             Edit
//                         </button>
//                     </div>
//                 </div>

//                 {/* Equipment Overview Card */}
//                 <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark mb-6">
//                     <div className="px-4 py-6 md:px-6 xl:px-7.5">
//                         <div className="flex items-start justify-between mb-6">
//                             <div className="flex items-center gap-4">
//                                 <div className="p-3 bg-gray-2 dark:bg-meta-4 rounded-xl">
//                                     {getLevelIcon(product.level)}
//                                 </div>
//                                 <div>
//                                     <h2 className="text-2xl font-bold text-black dark:text-white mb-1">{product.name}</h2>
//                                     <p className="text-body dark:text-bodydark capitalize">{product.level} Equipment</p>
//                                     <div className="flex items-center gap-2 mt-2">
//                                         <FaBarcode className="text-body dark:text-bodydark text-sm" />
//                                         <span className="text-sm text-body dark:text-bodydark">Serial: {product.serial_number}</span>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="text-right">
//                                 <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color} ${statusConfig.bgColor} ${statusConfig.borderColor} mb-2`}>
//                                     <div className="mr-2">{statusConfig.icon}</div>
//                                     {product.status}
//                                 </div>
//                                 <p className="text-2xl font-bold text-black dark:text-white">${product.price?.toLocaleString()}</p>
//                                 <p className="text-sm text-body dark:text-bodydark">Purchase Price</p>
//                             </div>
//                         </div>

//                         {/* Quick Stats */}
//                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                             <div className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <FaBoxes className="text-body dark:text-bodydark" />
//                                     <span className="text-sm font-medium text-body dark:text-bodydark">Quantity</span>
//                                 </div>
//                                 <p className="text-lg font-semibold text-black dark:text-white">{product.quantity} units</p>
//                             </div>
//                             <div className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <FaWarehouse className="text-body dark:text-bodydark" />
//                                     <span className="text-sm font-medium text-body dark:text-bodydark">Location</span>
//                                 </div>
//                                 <p className="text-lg font-semibold text-black dark:text-white">{product.store}</p>
//                             </div>
//                             <div className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <FaCalendarAlt className="text-body dark:text-bodydark" />
//                                     <span className="text-sm font-medium text-body dark:text-bodydark">Purchased</span>
//                                 </div>
//                                 <p className="text-lg font-semibold text-black dark:text-white">{product.purchase_date}</p>
//                             </div>
//                             <div className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <FaClock className="text-body dark:text-bodydark" />
//                                     <span className="text-sm font-medium text-body dark:text-bodydark">Warranty</span>
//                                 </div>
//                                 <p className="text-lg font-semibold text-black dark:text-white">{product.warranty_until}</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Tabs Section */}
//                 <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
//                     {/* Tab Headers */}
//                     <div className="border-b border-stroke dark:border-strokedark">
//                         <nav className="flex">
//                             {[
//                                 { id: 'overview', label: 'Overview', icon: FaIndustry },
//                                 { id: 'specifications', label: 'Specifications', icon: FaCogs },
//                                 { id: 'maintenance', label: 'Maintenance', icon: FaTools },
//                                 { id: 'history', label: 'History', icon: FaHistory }
//                             ].map((tab) => (
//                                 <button
//                                     key={tab.id}
//                                     onClick={() => setActiveTab(tab.id)}
//                                     className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
//                                             ? 'border-primary text-primary bg-gray-2 dark:bg-meta-4'
//                                             : 'border-transparent text-body dark:text-bodydark hover:text-black dark:hover:text-white hover:bg-gray-2 dark:hover:bg-meta-4'
//                                         }`}
//                                 >
//                                     <tab.icon className="text-sm" />
//                                     {tab.label}
//                                 </button>
//                             ))}
//                         </nav>
//                     </div>

//                     {/* Tab Content */}
//                     <div className="px-4 py-6 md:px-6 xl:px-7.5">
//                         {/* Overview Tab */}
//                         {activeTab === 'overview' && (
//                             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                                 <div>
//                                     <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Equipment Information</h3>
//                                     <div className="space-y-4">
//                                         <div className="flex items-center gap-3">
//                                             <FaIndustry className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Manufacturer</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.manufacturer}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <FaBarcode className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Model</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.model}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <FaMapMarkerAlt className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Detailed Location</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.location_details}</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div>
//                                     <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Contact Information</h3>
//                                     <div className="space-y-4">
//                                         <div className="flex items-center gap-3">
//                                             <FaUserTie className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Responsible Person</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.responsible_person}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <FaPhoneAlt className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Contact Number</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.contact_number}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <FaIndustry className="text-body dark:text-bodydark" />
//                                             <div>
//                                                 <p className="text-sm text-body dark:text-bodydark">Supplier</p>
//                                                 <p className="font-medium text-black dark:text-white">{product.supplier}</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}

//                         {/* Specifications Tab */}
//                         {activeTab === 'specifications' && (
//                             <div>
//                                 <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Technical Specifications</h3>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                     {Object.entries(product.specifications || {}).map(([key, value]) => (
//                                         <div key={key} className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                             <dt className="text-sm font-medium text-body dark:text-bodydark capitalize">
//                                                 {key.replace('_', ' ')}
//                                             </dt>
//                                             <dd className="text-lg font-semibold text-black dark:text-white mt-1">{value}</dd>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Maintenance Tab */}
//                         {activeTab === 'maintenance' && (
//                             <div>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                                     <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
//                                         <h4 className="font-semibold text-warning mb-2">Last Maintenance</h4>
//                                         <p className="text-body dark:text-bodydark">{product.last_maintenance}</p>
//                                     </div>
//                                     <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
//                                         <h4 className="font-semibold text-primary mb-2">Next Maintenance</h4>
//                                         <p className="text-body dark:text-bodydark">{product.next_maintenance}</p>
//                                     </div>
//                                 </div>
//                                 <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Maintenance Schedule</h3>
//                                 <div className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                     <p className="text-body dark:text-bodydark">Maintenance schedule and detailed information would be displayed here.</p>
//                                 </div>
//                             </div>
//                         )}

//                         {/* History Tab */}
//                         {activeTab === 'history' && (
//                             <div>
//                                 <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Maintenance History</h3>
//                                 <div className="space-y-4">
//                                     {product.maintenance_history?.map((record, index) => (
//                                         <div key={index} className="bg-gray-2 dark:bg-meta-4 rounded-lg p-4">
//                                             <div className="flex items-center justify-between mb-2">
//                                                 <h4 className="font-medium text-black dark:text-white">{record.type}</h4>
//                                                 <span className="text-sm text-success font-medium">{record.status}</span>
//                                             </div>
//                                             <div className="flex items-center gap-4 text-sm text-body dark:text-bodydark">
//                                                 <span>{record.date}</span>
//                                                 <span>•</span>
//                                                 <span>Technician: {record.technician}</span>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* Action Buttons Footer */}
//                 <div className="mt-6 flex items-center justify-between">
//                     <button
//                         onClick={handleDelete}
//                         className="inline-flex items-center px-4 py-2 text-sm font-medium text-danger bg-danger/10 border border-danger/20 rounded-lg hover:bg-danger/20 transition-colors"
//                     >
//                         <FaTrash className="mr-2 text-xs" />
//                         Delete Equipment
//                     </button>
//                     <div className="flex items-center gap-3">
//                         <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-body dark:text-bodydark bg-white dark:bg-boxdark border border-stroke dark:border-strokedark rounded-lg hover:bg-gray-1 dark:hover:bg-meta-4 transition-colors">
//                             <FaChartLine className="mr-2 text-xs" />
//                             View Analytics
//                         </button>
//                         <button
//                             onClick={handleEdit}
//                             className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-opacity-90 transition-colors"
//                         >
//                             <FaEdit className="mr-2 text-xs" />
//                             Edit Equipment
//                         </button>
//                     </div>
//                 </div>
//             </div>
//             );
// };