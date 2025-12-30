import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header/Navbar */}
      <header className="bg-white border-b border-secondary-200 shadow-sm">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h1 className="text-xl font-semibold text-secondary-900">Stocka</h1>
            </div>
            <nav className="flex gap-6">
              <a href="#" className="text-secondary-600 hover:text-primary-500 font-medium transition-colors">
                Dashboard
              </a>
              <a href="#" className="text-secondary-600 hover:text-primary-500 font-medium transition-colors">
                Orders
              </a>
              <a href="#" className="text-secondary-600 hover:text-primary-500 font-medium transition-colors">
                Catalog
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-secondary-900 mb-2">Welcome to Stocka</h2>
          <p className="text-secondary-600">Manage your wholesale orders efficiently</p>
        </div>

        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Stat Card 1 */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Total Orders</h3>
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-secondary-900">248</p>
            <p className="text-sm text-secondary-500 mt-1">+12% from last month</p>
          </div>

          {/* Stat Card 2 */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Active Products</h3>
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-secondary-900">1,432</p>
            <p className="text-sm text-secondary-500 mt-1">Across 24 categories</p>
          </div>

          {/* Stat Card 3 */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Revenue</h3>
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-secondary-900">$45,231</p>
            <p className="text-sm text-secondary-500 mt-1">+8% from last month</p>
          </div>
        </div>

        {/* Demo Form Card */}
        <div className="card max-w-2xl">
          <h3 className="text-xl font-semibold text-secondary-900 mb-6">Quick Order Form</h3>
          <form className="space-y-4">
            <div>
              <label htmlFor="product" className="label">Product Name</label>
              <input 
                type="text" 
                id="product"
                placeholder="Search for a product..." 
                className="input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="quantity" className="label">Quantity</label>
                <input 
                  type="number" 
                  id="quantity"
                  placeholder="0" 
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="supplier" className="label">Supplier</label>
                <select id="supplier" className="input">
                  <option value="">Select supplier...</option>
                  <option value="1">Supplier A</option>
                  <option value="2">Supplier B</option>
                  <option value="3">Supplier C</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary">
                Place Order
              </button>
              <button type="button" className="btn-secondary">
                Save as Draft
              </button>
              <button type="button" className="btn-ghost">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default App

