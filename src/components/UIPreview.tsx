import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Smartphone, Monitor } from "lucide-react";

export function UIPreview() {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Beautiful, Intuitive Interface
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A seamless experience across all your devices
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mobile Preview */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-400 rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900">Mobile Experience</h3>
                  <p className="text-gray-500">iOS & Android</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-6 space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-purple-600 rounded-full" />
                    <span className="text-gray-600">Sign Up</span>
                  </div>
                  <div className="h-2 bg-purple-200 rounded-full w-3/4" />
                </div>
                
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-purple-600 rounded-full" />
                    <span className="text-gray-600">Confession Form</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-purple-200 rounded-full" />
                    <div className="h-2 bg-purple-200 rounded-full w-5/6" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl p-4 shadow-lg">
                  <p className="text-white text-center">It's a Match! 🎉</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Desktop Preview */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
                  <Monitor className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900">Desktop Experience</h3>
                  <p className="text-gray-500">Web Application</p>
                </div>
              </div>
              
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1713857297379-6fc26e70f581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBtb2Rlcm58ZW58MXx8fHwxNzYzMDcyMjA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Desktop Interface"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              
              {/* Feature Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">
                  Dashboard
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">
                  Pending Confessions
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">
                  Match History
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
