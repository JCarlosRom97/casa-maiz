import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Linking,
} from 'react-native';
import type { LexicalNode, PrivacyPolicyData } from '../types/cms';
import { styles } from '../theme/Blocks/PrivacyPolicyBlock.styles';

interface PrivacyPolicyBlockProps {
  data: PrivacyPolicyData;
}

/**
 * Recursive AST renderer for Lexical rich text JSON payloads emitted by Payload CMS.
 * Resolves paragraph structures, inline links, and text leaves into native typography nodes.
 */
const renderLexicalNode = (node?: LexicalNode, index: number = 0): React.ReactNode => {
  if (!node) return null;

  if (node.type === 'text') {
    return node.text;
  }

  if (node.type === 'link') {
    const url = node.fields?.url;
    return (
      <Text
        key={`link-${index}-${url}`}
        style={styles.linkText}
        onPress={() => {
          if (url) {
            Linking.canOpenURL(url).then((supported) => {
              if (supported) Linking.openURL(url);
            });
          }
        }}
      >
        {node.children?.map((child, childIdx) => renderLexicalNode(child, childIdx))}
      </Text>
    );
  }

  if (node.type === 'paragraph') {
    return (
      <Text key={`para-${index}`} style={styles.paragraph}>
        {node.children?.map((child, childIdx) => renderLexicalNode(child, childIdx))}
      </Text>
    );
  }

  if (node.children) {
    return node.children.map((child, childIdx) => (
      <React.Fragment key={`frag-${index}-${childIdx}`}>
        {renderLexicalNode(child, childIdx)}
      </React.Fragment>
    ));
  }

  return null;
};

/**
 * CMS block rendering structured legal documentation (Privacy Policy, Terms & Conditions).
 * Parses Lexical Rich Text ASTs, formats localization dates (`es-MX`), and presents
 * a clear badge hierarchy for policy status.
 */
export const PrivacyPolicyBlock: React.FC<PrivacyPolicyBlockProps> = ({
  data,
}) => {
  if (!data) return null;

  const { title, summary, content, effectiveAt } = data;

  // Formats ISO timestamp into localized Mexican Spanish human-readable date format
  const formattedDate = effectiveAt
    ? new Date(effectiveAt).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Policy Header & Badge Metadata */}
      <View style={styles.header}>
        <View style={styles.titleBadgeRow}>
          <Text style={styles.shieldIcon}>🛡️</Text>
          <Text style={styles.title}>{title}</Text>
        </View>

        {(!!summary || !!formattedDate) && (
          <View style={styles.summaryCard}>
            {!!summary && <Text style={styles.summary}>{summary}</Text>}

            {!!formattedDate && (
              <View style={styles.dateBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.dateText}>
                  Vigente desde el {formattedDate}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Lexical AST Body Parsing */}
      <View style={styles.contentBody}>
        {renderLexicalNode(content?.root)}
      </View>
    </ScrollView>
  );
};

export default PrivacyPolicyBlock;