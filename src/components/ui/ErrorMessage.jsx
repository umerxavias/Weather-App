import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { Card, CardContent } from './Card';

export const ErrorMessage = ({ 
  title = 'Something went wrong', 
  message, 
  onRetry,
  className 
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-destructive/50 bg-destructive/5">
        <CardContent className="flex flex-col items-center text-center p-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
          >
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          </motion.div>
          
          <h3 className="text-lg font-semibold text-destructive mb-2">
            {title}
          </h3>
          
          {message && (
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              {message}
            </p>
          )}
          
          {onRetry && (
            <Button 
              onClick={onRetry}
              variant="outline"
              className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

