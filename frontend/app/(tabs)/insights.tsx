import React, { useCallback, useEffect, useState } from "react";
import {
  View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import api from "../../lib/api";
import { theme } from "../../constants/theme";
import { BranchPicker } from "../../components/BranchPicker";

type Insight = { type: string; title: string; message: string; impact?: string };

const TYPE_META: Record<string, { icon: any; color: string }> = {
  prediction: { icon: "trending-up", color: "#3B82F6" },
  recommendation: { icon: "bulb", color: "#F59E0B" },
  alert: { icon: "warning", color: "#EF4444" },
  opportunity: { icon: "rocket", color: "#10B981" },
};

export default function Insights() {
  const [branches, setBranches] = useState<any[]>([]);
  const [branchId, setBranchId] = useState("all");
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatedAt, setGeneratedAt] = useState<string>("");

  const load = useCallback(async (bid = branchId) => {
    setLoading(true);
    try {
      const [b, r] = await Promise.all([
        branches.length ? Promise.resolve({ data: branches }) : api.get("/branches"),
        api.get("/ai/insights", { params: { branch_id: bid } }),
      ]);
      if (!branches.length) setBranches(b.data);
      setInsights(r.data.insights || []);
      setGeneratedAt(r.data.generated_at);
    } finally { setLoading(false); }
  }, [branchId, branches]);

  useEffect(() => { load(branchId); }, [branchId]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <View style={styles.pill}>
              <Ionicons name="sparkles" size={12} color={theme.colors.semantic.ai} />
              <Text style={styles.pillText}>AI INSIGHTS</Text>
            </View>
            <Text style={styles.title}>Your restaurant, explained.</Text>
            <Text style={styles.sub}>
              Powered by Claude Sonnet 4.5 · analysing 30 days of data
            </Text>
          </View>
          <TouchableOpacity testID="refresh-insights" onPress={() => load()} style={styles.iconBtn}>
            <Ionicons name="refresh" size={20} color={theme.colors.text.primary} />
          </TouchableOpacity>
        </View>

        <View style={{ marginBottom: 20 }}>
          <BranchPicker branches={branches} value={branchId} onChange={setBranchId} />
        </View>

        {loading ? (
          <View style={styles.loadingCard}>
            <ActivityIndicator color={theme.colors.semantic.ai} />
            <Text style={styles.loadingText}>Generating insights…</Text>
          </View>
        ) : (
          insights.map((ins, i) => {
            const meta = TYPE_META[ins.type] || TYPE_META.recommendation;
            return (
              <View key={i} style={[styles.card, { borderColor: meta.color + "40" }]} testID={`insight-card-${i}`}>
                <View style={styles.cardHead}>
                  <View style={[styles.iconBadge, { backgroundColor: meta.color + "25" }]}>
                    <Ionicons name={meta.icon} size={16} color={meta.color} />
                  </View>
                  <Text style={styles.insightType}>{ins.type.toUpperCase()}</Text>
                  {ins.impact && (
                    <View style={[styles.impactTag, { backgroundColor: meta.color + "15" }]}>
                      <Text style={[styles.impactText, { color: meta.color }]}>{ins.impact} impact</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.insightTitle}>{ins.title}</Text>
                <Text style={styles.insightMsg}>{ins.message}</Text>
              </View>
            );
          })
        )}

        {!loading && generatedAt && (
          <Text style={styles.genNote}>
            Generated {new Date(generatedAt).toLocaleTimeString()} · tap refresh for new insights
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { padding: 24, paddingBottom: 40 },
  header: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20 },
  pill: {
    flexDirection: "row", alignItems: "center", alignSelf: "flex-start",
    backgroundColor: theme.colors.semantic.aiBg, paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 999, marginBottom: 10, gap: 6,
  },
  pillText: { color: theme.colors.semantic.ai, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  title: { color: theme.colors.text.primary, fontSize: 22, fontWeight: "800", letterSpacing: -0.5, lineHeight: 28 },
  sub: { color: theme.colors.text.secondary, fontSize: 12, marginTop: 6 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surface,
    borderWidth: 1, borderColor: theme.colors.border, alignItems: "center", justifyContent: "center",
  },
  loadingCard: {
    backgroundColor: theme.colors.surface, borderRadius: 12, padding: 40,
    borderWidth: 1, borderColor: theme.colors.border, alignItems: "center",
  },
  loadingText: { color: theme.colors.text.secondary, marginTop: 14, fontSize: 13 },
  card: {
    backgroundColor: theme.colors.surface, borderRadius: 12, padding: 18,
    borderWidth: 1, marginBottom: 12,
  },
  cardHead: { flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 8 },
  iconBadge: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  insightType: { color: theme.colors.text.tertiary, fontSize: 10, fontWeight: "800", letterSpacing: 1, flex: 1 },
  impactTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  impactText: { fontSize: 10, fontWeight: "700" },
  insightTitle: { color: theme.colors.text.primary, fontSize: 16, fontWeight: "700", marginBottom: 6 },
  insightMsg: { color: theme.colors.text.secondary, fontSize: 13, lineHeight: 20 },
  genNote: { color: theme.colors.text.tertiary, fontSize: 11, textAlign: "center", marginTop: 16 },
});
