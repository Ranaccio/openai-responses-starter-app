import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { action, loop_analysis, ...otherParams } = await request.json();
    
    console.log("Emotional Healing API called with:", { action, loop_analysis, otherParams });
    
    if (action === '_create_healing_plan') {
      // Validate that loop_analysis is provided
      if (!loop_analysis) {
        return NextResponse.json(
          { error: "Missing required parameter: loop_analysis" },
          { status: 400 }
        );
      }
      
      // Process the healing plan creation
      const healingPlan = {
        id: `plan_${Date.now()}`,
        analysis: loop_analysis,
        recommendations: generateRecommendations(loop_analysis),
        timestamp: new Date().toISOString(),
        additionalParams: otherParams
      };
      
      return NextResponse.json({
        success: true,
        healing_plan: healingPlan,
        message: "Healing plan created successfully"
      });
    }
    
    return NextResponse.json(
      { error: "Invalid action specified" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error in emotional healing API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateRecommendations(loopAnalysis: any) {
  // Basic recommendation logic based on loop analysis
  const recommendations = [];
  
  if (loopAnalysis.patterns) {
    recommendations.push("Focus on breaking negative thought patterns");
  }
  
  if (loopAnalysis.triggers) {
    recommendations.push("Identify and address emotional triggers");
  }
  
  if (loopAnalysis.duration) {
    recommendations.push("Implement time-based healing interventions");
  }
  
  // Default recommendations
  recommendations.push(
    "Practice mindfulness and self-awareness",
    "Consider professional support if needed",
    "Establish healthy coping mechanisms"
  );
  
  return recommendations;
}