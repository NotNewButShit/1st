import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock } from "lucide-react";

interface FeaturedNewsCardProps {
  title: string;
  description: string;
  imageUrl: string;
  source: string;
  timestamp: string;
  articleUrl: string;
}

const FeaturedNewsCard = ({
  title = "Supreme Court Rules on Landmark Voting Rights Case",
  description = "In a 6-3 decision, the Supreme Court has upheld new regulations on mail-in voting procedures across multiple states. The ruling is expected to have significant implications for the upcoming election cycle and has drawn mixed reactions from lawmakers on both sides of the aisle.",
  imageUrl = "https://images.unsplash.com/photo-1575535468632-345892291673?w=800&q=80",
  source = "The Washington Post",
  timestamp = "2 hours ago",
  articleUrl = "#",
}: FeaturedNewsCardProps) => {
  return (
    <Card className="w-full overflow-hidden bg-white border-none shadow-md">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative h-[300px] md:h-full">
          <img
            src={imageUrl}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between p-6">
          <div>
            <CardHeader className="p-0 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="secondary"
                  className="bg-blue-100 text-blue-700 hover:bg-blue-200"
                >
                  Politics
                </Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {timestamp}
                </div>
              </div>
              <CardTitle className="text-2xl md:text-3xl font-bold leading-tight text-gray-900">
                {title}
              </CardTitle>
            </CardHeader>

            <CardContent className="p-0">
              <CardDescription className="text-base text-gray-700 mb-4">
                {description}
              </CardDescription>
            </CardContent>
          </div>

          <CardFooter className="p-0 flex flex-col items-start gap-4">
            <div className="text-sm text-gray-600">
              Source: <span className="font-medium">{source}</span>
            </div>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => window.open(articleUrl, "_blank")}
            >
              Read more <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
};

export default FeaturedNewsCard;
