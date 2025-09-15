import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Home } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-600 text-white">
        <div className="container mx-auto px-8 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Home className="h-6 w-6" />
              <span className="text-xl font-bold">Homestead</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="hover:text-blue-200 transition-colors">
                About Us
              </a>
              <a href="#" className="hover:text-blue-200 transition-colors">
                Management
              </a>
              <a href="#" className="hover:text-blue-200 transition-colors">
                Project
              </a>
              <a href="#" className="hover:text-blue-200 transition-colors">
                FAQ
              </a>
            </nav>
            <Button variant="outline" className="bg-white text-blue-600 hover:bg-blue-50 border-white">
              Contact Us
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white relative overflow-hidden">
        <div className="container mx-auto px-8 lg:px-12 py-24 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-balance">
                We create your future residence
              </h1>
              <p className="text-lg text-blue-100 max-w-md">
                Made for you convenience for a more beautiful future for you and your family.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold">$2.5M+</div>
                  <div className="text-blue-200">Clients served</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">8.4M+</div>
                  <div className="text-blue-200">Happy customers</div>
                </div>
              </div>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full">
                Get Started
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/modern-luxury-house-architecture-with-glass-window.jpg"
                alt="Modern luxury house"
                width={500}
                height={600}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Satisfaction Section */}
      <section className="py-24 lg:py-40">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Satisfaction is the key</h2>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">More about us</h3>
              <p className="text-gray-600 leading-relaxed">
                Satisfaction is the key to our success. We strive to ensure every customer leaves happy with our quality
                service and attention to detail. Your satisfaction is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dream House Section */}
      <section className="py-24">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="bg-gray-900 rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src="/luxury-modern-house-with-swimming-pool-and-outdoor.jpg"
                  alt="Luxury house with pool"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-10 lg:p-16 text-white">
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">
                  Your ideal your dreams all you want we createted it.
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  We are here to make your dream comes true, no matter how crazy whatever you want we make can create to
                  full fill your dream home.
                </p>
                <Button variant="link" className="text-white p-0 h-auto font-semibold">
                  Read more →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Grade Building Section */}
      <section className="py-24 lg:py-40">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-start mb-24">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                <span className="text-blue-600">Top</span> grade building
              </h2>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Our Projects</h3>
              <p className="text-gray-600 leading-relaxed">
                Discover exceptional living with our real estate project. Tailored to fit your lifestyle, our properties
                offer timeless elegance and modern amenities in a prime location.
              </p>
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/house1.jpeg" alt="Pennsylvania apartment" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Pennsylvania apartment</h4>
                <p className="text-sm text-gray-600">3001 reached St. Richardson, california</p>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/house2.jpeg" alt="California Housing" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">California Housing</h4>
                <p className="text-sm text-gray-600">4076 st. Gray office Pennsylvania</p>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/HawaiiTower.jpeg" alt="Hawaii Tower" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Hawaii Tower</h4>
                <p className="text-sm text-gray-600">3001 reached St. Richardson, california</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-blue-600 text-white py-24 lg:py-40">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Let's us listen to your problems</h2>
              <p className="text-blue-100 leading-relaxed">
                Made for you convenience for a more beautiful future for you and your family.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-blue-700 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                <span>I have no idea?</span>
                <ArrowRight className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-700 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                <span>Why should Homestead?</span>
                <ArrowRight className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-700 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                <span>What benefits can I get?</span>
                <ArrowRight className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-700 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                <span>The price we give?</span>
                <ArrowRight className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-700 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                <span>What you got?</span>
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="grid md:grid-cols-4 gap-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Home className="h-6 w-6" />
                <span className="text-xl font-bold">Homestead</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About Us</h4>
              <p className="text-gray-400 text-sm">info@homestead.com</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Management</h4>
              <p className="text-gray-400 text-sm">+628-2316-4759</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Enter your email address</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm"
                />
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
