import HeroSection from "@/components/hero";
import { Button } from "@/components/ui/button";
import { statsData } from "@/data/landing";
import { featuresData } from "@/data/landing";
import {
  Card,
  CardContent,
} from "@/components/ui/card"

export default function Home() {
  return (
    <div className="mt-40">
      <HeroSection />

      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((statsData, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {statsData.value}
                </div>
                <div>{statsData.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div>
          <h2>Everything to manage your finances</h2>
          <div>
            {featuresData.map((feature, index) => {
              return (
                <Card key={index}>
                  <CardContent>
                    {feature.icon}
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </CardContent>
                </Card>
              );            
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
