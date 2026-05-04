import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Search, Plus, Filter, Edit2, Archive, Trash2, LayoutDashboard, X, UploadCloud, FileDown, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import productsData from '@/data/products.json';

// Enrich mock data with admin fields
const enrichedProducts = productsData.map((p, i) => ({
  ...p,
  status: i % 5 === 0 ? 'Draft' : (i % 8 === 0 ? 'Out of Stock' : 'Active'),
  inventory: i % 8 === 0 ? 0 : Math.floor(Math.random() * 100) + 10,
  variants: Math.floor(Math.random() * 5) + 1,
}));

export default function AdminProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [hasVariants, setHasVariants] = useState(false);
  const [options, setOptions] = useState([{ name: 'Size', values: '' }]);

  const tabs = ['All', 'Active', 'Draft', 'Out of Stock'];

  // Generate combinations for variants
  const generateVariants = useMemo(() => {
    if (!hasVariants) return [];
    
    // Filter out options with empty values
    const validOptions = options.filter(opt => opt.name && opt.values.trim());
    if (validOptions.length === 0) return [];
    
    // Parse comma separated values
    const parsedOptions = validOptions.map(opt => ({
      name: opt.name,
      values: opt.values.split(',').map(v => v.trim()).filter(Boolean)
    }));
    
    if (parsedOptions.some(opt => opt.values.length === 0)) return [];
    
    // Cartesian product
    const cartesian = (arrays: string[][]) => {
      return arrays.reduce<string[][]>((a, b) => 
        a.flatMap(d => b.map(e => [...d, e])),
        [[]]
      );
    };
    
    const valueArrays = parsedOptions.map(opt => opt.values);
    const combinations = cartesian(valueArrays);
    
    return combinations.map(combo => combo.join(' / '));
  }, [hasVariants, options]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return enrichedProducts.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'All' || p.status === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(new Set(filteredProducts.map(p => p.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectOne = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Active': return <span className="px-2.5 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Active</span>;
      case 'Draft': return <span className="px-2.5 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">Draft</span>;
      case 'Out of Stock': return <span className="px-2.5 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">Out of Stock</span>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] pb-24 font-sans">
      <Head>
        <title>Products | Admin | Rupani</title>
      </Head>

      {/* Admin Navbar mock */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-bold text-xl tracking-tighter">RUPANI ADMIN</Link>
          <div className="hidden md:flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-md text-sm text-gray-600 font-medium">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold">A</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 px-4 rounded-md shadow-sm !rounded-md">
              Export
            </Button>
            <Button 
              variant="outline" 
              className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 px-4 rounded-md shadow-sm !rounded-md flex items-center gap-2"
              onClick={() => setIsImportModalOpen(true)}
            >
              <FileDown className="w-4 h-4" />
              Import
            </Button>
            <Button 
              className="bg-gray-900 hover:bg-gray-800 text-white h-9 px-4 rounded-md shadow-sm flex items-center gap-2 !rounded-md"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus className="w-4 h-4" />
              Add product
            </Button>
          </div>
        </div>

        {/* Main Table Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative">
          
          {/* Tabs */}
          <div className="border-b border-gray-200 px-2 flex overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setSelectedIds(new Set()); }}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab 
                    ? 'border-gray-900 text-gray-900' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Filter Bar */}
          <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products" 
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 rounded-md px-3 flex items-center gap-2 whitespace-nowrap w-full sm:w-auto !rounded-md">
              <Filter className="w-4 h-4" />
              More filters
            </Button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-200">
                <tr>
                  <th scope="col" className="p-4 w-4">
                    <div className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                        checked={filteredProducts.length > 0 && selectedIds.size === filteredProducts.length}
                        onChange={handleSelectAll}
                      />
                    </div>
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">Product</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Inventory</th>
                  <th scope="col" className="px-4 py-3 font-medium">Category</th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => {
                    const isSelected = selectedIds.has(product.id);
                    return (
                      <tr 
                        key={product.id} 
                        className={`border-b last:border-b-0 transition-colors hover:bg-gray-50 ${isSelected ? 'bg-gray-50/80' : 'bg-white'}`}
                      >
                        <td className="p-4">
                          <div className="flex items-center">
                            <input 
                              type="checkbox" 
                              className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                              checked={isSelected}
                              onChange={() => handleSelectOne(product.id)}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-md border border-gray-200 overflow-hidden bg-gray-100 shrink-0">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-medium text-gray-900 hover:underline cursor-pointer line-clamp-2">{product.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {getStatusBadge(product.status)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {product.inventory > 0 
                            ? <span className="text-gray-900">{product.inventory} in stock</span>
                            : <span className="text-red-600">Out of stock</span>
                          }
                          <div className="text-xs text-gray-400 mt-0.5">for {product.variants} variants</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs">{product.category}</span>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap font-medium text-gray-900">
                          ₹{product.price}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Floating Bulk Actions Bar */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-8 fade-in duration-300">
          <div className="bg-gray-900 text-white rounded-lg shadow-xl px-4 py-3 flex items-center gap-4 text-sm font-medium">
            <span className="px-2 border-r border-gray-700">{selectedIds.size} selected</span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 hover:bg-gray-800 rounded-md flex items-center gap-2 transition-colors">
                <Edit2 className="w-4 h-4" /> Edit
              </button>
              <button className="px-3 py-1.5 hover:bg-gray-800 rounded-md flex items-center gap-2 transition-colors">
                <Archive className="w-4 h-4" /> Set as draft
              </button>
              <button className="px-3 py-1.5 hover:bg-red-900/50 text-red-400 rounded-md flex items-center gap-2 transition-colors">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#f4f6f8] w-full max-w-4xl h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            {/* Modal Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-500">
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-bold text-gray-900">Add product</h2>
              </div>
            </div>

            {/* Modal Content Scrollable */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-6">
                
                {/* Left Column (Main Details) */}
                <div className="flex-1 space-y-6">
                  {/* Title & Description */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <Input type="text" placeholder="Short sleeve t-shirt" className="w-full text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea 
                        rows={4} 
                        className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" 
                        placeholder="Add product description..."
                      />
                    </div>
                  </div>

                  {/* Media */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <h3 className="font-semibold text-gray-900">Media</h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                      <UploadCloud className="w-8 h-8 text-gray-400 mb-3" />
                      <div className="text-sm font-medium text-gray-900">Add files</div>
                      <div className="text-xs text-gray-500 mt-1">Accepts images, videos, or 3D models</div>
                    </div>
                  </div>

                  {/* Pricing */}
                  {!hasVariants && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                      <h3 className="font-semibold text-gray-900">Pricing</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₹</span>
                            <Input type="number" placeholder="0.00" className="pl-7 w-full text-sm" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Compare-at price</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₹</span>
                            <Input type="number" placeholder="0.00" className="pl-7 w-full text-sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Inventory */}
                  {!hasVariants && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                      <h3 className="font-semibold text-gray-900">Inventory</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">SKU (Stock Keeping Unit)</label>
                          <Input type="text" className="w-full text-sm" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                          <Input type="number" defaultValue={0} className="w-full text-sm" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Variants */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <h3 className="font-semibold text-gray-900">Variants</h3>
                    
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                        checked={hasVariants}
                        onChange={(e) => setHasVariants(e.target.checked)}
                      />
                      <span className="text-sm font-medium text-gray-700">This product has options, like size or color</span>
                    </label>

                    {hasVariants && (
                      <div className="pt-4 border-t border-gray-200 space-y-4 animate-in fade-in duration-300">
                        {options.map((option, index) => (
                          <div key={index} className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200 relative">
                            {options.length > 1 && (
                              <button 
                                onClick={() => setOptions(options.filter((_, i) => i !== index))}
                                className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Option name</label>
                              <Input 
                                type="text" 
                                value={option.name} 
                                onChange={(e) => {
                                  const newOptions = [...options];
                                  newOptions[index].name = e.target.value;
                                  setOptions(newOptions);
                                }}
                                className="w-full text-sm bg-white" 
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Option values</label>
                              <Input 
                                type="text" 
                                placeholder="Comma separated, e.g. Small, Medium, Large" 
                                value={option.values}
                                onChange={(e) => {
                                  const newOptions = [...options];
                                  newOptions[index].values = e.target.value;
                                  setOptions(newOptions);
                                }}
                                className="w-full text-sm bg-white" 
                              />
                            </div>
                          </div>
                        ))}
                        
                        {options.length < 3 && (
                          <Button 
                            variant="outline" 
                            className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 px-4 text-sm rounded-md"
                            onClick={() => setOptions([...options, { name: '', values: '' }])}
                          >
                            <Plus className="w-4 h-4 mr-2" /> Add another option
                          </Button>
                        )}

                        {generateVariants.length > 0 && (
                          <div className="mt-6 animate-in slide-in-from-top-2 fade-in duration-300">
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Preview</h4>
                            <div className="border border-gray-200 rounded-lg overflow-hidden overflow-x-auto">
                              <table className="w-full text-left text-sm text-gray-600 min-w-[500px]">
                                <thead className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                                  <tr>
                                    <th className="px-4 py-2 font-medium">Variant</th>
                                    <th className="px-4 py-2 font-medium w-32">Price</th>
                                    <th className="px-4 py-2 font-medium w-28">Quantity</th>
                                    <th className="px-4 py-2 font-medium w-40">SKU</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {generateVariants.map((variant, idx) => (
                                    <tr key={idx} className="border-b last:border-b-0 bg-white">
                                      <td className="px-4 py-3 font-medium text-gray-900">{variant}</td>
                                      <td className="px-4 py-3"><Input type="number" placeholder="0.00" className="w-full text-xs h-8" /></td>
                                      <td className="px-4 py-3"><Input type="number" defaultValue={0} className="w-full text-xs h-8" /></td>
                                      <td className="px-4 py-3"><Input type="text" className="w-full text-xs h-8" /></td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column (Organization) */}
                <div className="w-full md:w-80 space-y-6 shrink-0">
                  {/* Status */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <h3 className="font-semibold text-gray-900">Status</h3>
                    <select className="w-full border border-gray-300 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900">
                      <option value="active">Active</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  {/* Organization */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                    <h3 className="font-semibold text-gray-900 mb-4">Product organization</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select className="w-full border border-gray-300 rounded-md p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900">
                        <option value="">Select category...</option>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Premium">Premium</option>
                        <option value="Daily Wear">Daily Wear</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Product type</label>
                      <Input type="text" placeholder="e.g. Oxford Shoes" className="w-full text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Vendor</label>
                      <Input type="text" defaultValue="Rupani" className="w-full text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                      <Input type="text" placeholder="Find or create tags" className="w-full text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3 shrink-0">
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)} className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 px-4 rounded-md">
                Discard
              </Button>
              <Button onClick={() => setIsAddModalOpen(false)} className="bg-gray-900 hover:bg-gray-800 text-white h-9 px-4 rounded-md">
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsImportModalOpen(false)}></div>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg relative z-10 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Import products by CSV</h2>
              <button onClick={() => setIsImportModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div className="text-sm text-gray-600">
                <a href="#" className="text-blue-600 hover:underline">Download a sample CSV template</a> to see an example of the format required.
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Upload className="w-6 h-6 text-gray-500" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Add file</h3>
                <p className="text-xs text-gray-500">or drop files to upload</p>
              </div>
              
              <div className="flex items-start gap-3 bg-blue-50/50 p-4 rounded-lg">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                <div className="text-sm text-gray-700">
                  Overwrite any current products that have the same handle. Existing values will be used for any missing columns.
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50 rounded-b-xl">
              <Button variant="outline" onClick={() => setIsImportModalOpen(false)} className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 h-9 px-4 rounded-md">
                Cancel
              </Button>
              <Button onClick={() => setIsImportModalOpen(false)} className="bg-gray-900 hover:bg-gray-800 text-white h-9 px-4 rounded-md opacity-50 cursor-not-allowed">
                Upload and continue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
