import numpy as np
import pandas as pd
from flask import Flask, jsonify
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

app = Flask(__name__)

def train_model():
    data = pd.read_csv("energy.csv")
    X = data['power'].values

    X_train = []
    y_train = []

    for i in range(10, len(X)):
        X_train.append(X[i-10:i])
        y_train.append(X[i])

    X_train, y_train = np.array(X_train), np.array(y_train)

    model = Sequential()
    model.add(LSTM(50, input_shape=(X_train.shape[1], 1)))
    model.add(Dense(1))

    model.compile(optimizer='adam', loss='mse')
    model.fit(X_train, y_train, epochs=5)

    return model

model = train_model()

@app.route("/predict")
def predict():
    sample = np.random.rand(10,1)
    pred = model.predict(sample.reshape(1,10,1))
    return jsonify({"prediction": float(pred[0][0])})

app.run(port=6000)